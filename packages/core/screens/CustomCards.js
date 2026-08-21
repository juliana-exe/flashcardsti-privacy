// ─────────────────────────────────────────────────────────────────────────────
//  screens/CustomCards.js — Flashcards Personalizados com Decks e Importação
//
//  Formatos de importação suportados:
//    CSV / TSV  : frente,verso[,materia]  ou  frente;verso[;materia]  ou  frente\tverso[\tmateria]
//    TXT pipes  : frente|verso[|materia]
//    Q/A blocks : Q: pergunta\nA: resposta  (separados por linha em branco)
// ─────────────────────────────────────────────────────────────────────────────

import React, { useState, useCallback, useEffect } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity,
  ScrollView, TextInput, Modal, Alert,
  KeyboardAvoidingView, Platform, ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as DocumentPicker from 'expo-document-picker';
import * as FileSystem from 'expo-file-system';
import {
  X, Plus, PenLine, Trash2, BookOpen, ChevronLeft,
  FolderOpen, Folder, Upload, FileText, CheckCircle,
  MoreVertical, ArrowRightLeft,
} from 'lucide-react-native';
import * as Haptics from 'expo-haptics';

import C from '@flashcards/theme';
import { APP_STORAGE_PREFIX } from '@flashcards/app-config';
import AdBanner from './AdBanner';

const DECKS_KEY = `${APP_STORAGE_PREFIX}:custom_decks`;
const CARDS_KEY = `${APP_STORAGE_PREFIX}:custom_cards`;

function genId() {
  return 'c_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6);
}

// ─────────────────────────────────────────────────────────────────────────────
//  PARSER DE ARQUIVOS
// ─────────────────────────────────────────────────────────────────────────────
function parseFile(content, filename) {
  const trimmed = content.trim();

  // 1. Formato Q/A
  if (/^\s*Q:/im.test(trimmed) && /^\s*A:/im.test(trimmed)) {
    const cards = [];
    const blocks = trimmed.split(/\n\s*\n+/);
    for (const block of blocks) {
      const qm = block.match(/Q:\s*(.+)/i);
      const am = block.match(/A:\s*([\s\S]+?)(?=\nM:|$)/i);
      const mm = block.match(/M:\s*(.+)/i);
      if (qm && am) {
        cards.push({ frente: qm[1].trim(), verso: am[1].trim(), materia: mm ? mm[1].trim() : '' });
      }
    }
    if (cards.length > 0) return { cards, format: 'Q/A' };
  }

  // 2. Separadores: tab, ponto-e-vírgula, vírgula, pipe
  const firstLine = trimmed.split('\n')[0];
  let sep = null;
  if (firstLine.includes('\t'))                          sep = '\t';
  else if (firstLine.includes(';') && !firstLine.includes(',')) sep = ';';
  else if (firstLine.includes('|'))                     sep = '|';
  else if (firstLine.includes(','))                     sep = ',';

  if (sep) {
    const lines = trimmed.split('\n').map(l => l.trim()).filter(Boolean);
    const start = /^(frente|front|pergunta|question|term|q)/i.test(lines[0]) ? 1 : 0;
    const cards = [];
    for (let i = start; i < lines.length; i++) {
      const parts = lines[i].split(sep).map(p => p.trim().replace(/^["']|["']$/g, ''));
      if (parts.length >= 2 && parts[0] && parts[1]) {
        cards.push({ frente: parts[0], verso: parts[1], materia: parts[2] ?? '' });
      }
    }
    if (cards.length > 0) {
      const fmt = sep === '\t' ? 'TSV / Anki' : sep === ',' ? 'CSV' : sep === ';' ? 'CSV (;)' : 'TXT (|)';
      return { cards, format: fmt };
    }
  }

  return { cards: [], format: null };
}

// ─────────────────────────────────────────────────────────────────────────────
//  PERSISTÊNCIA
// ─────────────────────────────────────────────────────────────────────────────
async function loadData() {
  const [rawDecks, rawCards] = await Promise.all([
    AsyncStorage.getItem(DECKS_KEY),
    AsyncStorage.getItem(CARDS_KEY),
  ]);
  let decks = rawDecks ? JSON.parse(rawDecks) : [];
  let cards = rawCards ? JSON.parse(rawCards) : [];

  // Migração: cards antigos sem deckId vão para deck "Geral"
  if (cards.some(c => !c.deckId)) {
    let geral = decks.find(d => d.name === 'Geral');
    if (!geral) {
      geral = { id: genId(), name: 'Geral', createdAt: Date.now() };
      decks = [geral, ...decks];
    }
    cards = cards.map(c => c.deckId ? c : { ...c, deckId: geral.id });
    await Promise.all([
      AsyncStorage.setItem(DECKS_KEY, JSON.stringify(decks)),
      AsyncStorage.setItem(CARDS_KEY, JSON.stringify(cards)),
    ]);
  }

  return { decks, cards };
}

// ─────────────────────────────────────────────────────────────────────────────
//  Modal de criar / editar card
// ─────────────────────────────────────────────────────────────────────────────
function CardFormModal({ visible, initial, onSave, onClose }) {
  const [frente,  setFrente]  = useState('');
  const [verso,   setVerso]   = useState('');
  const [materia, setMateria] = useState('');

  useEffect(() => {
    if (visible) {
      setFrente(initial?.frente  ?? '');
      setVerso(initial?.verso   ?? '');
      setMateria(initial?.materia ?? '');
    }
  }, [visible, initial]);

  const isValid = frente.trim().length > 0 && verso.trim().length > 0;

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <View style={cs.modalOverlay}>
          <View style={cs.modalSheet}>
            <View style={cs.modalHeader}>
              <Text style={cs.modalTitle}>{initial ? 'Editar card' : 'Novo card'}</Text>
              <TouchableOpacity style={cs.modalClose} onPress={onClose}>
                <X color={C.textDim} size={18} />
              </TouchableOpacity>
            </View>
            <Text style={cs.fieldLabel}>PERGUNTA / FRENTE *</Text>
            <TextInput style={cs.input} value={frente} onChangeText={setFrente}
              placeholder="Ex: O que é TCP?" placeholderTextColor={C.textMuted}
              multiline maxLength={300} />
            <Text style={cs.fieldLabel}>RESPOSTA / VERSO *</Text>
            <TextInput style={[cs.input, cs.inputTall]} value={verso} onChangeText={setVerso}
              placeholder="Ex: Protocolo de transporte orientado à conexão..."
              placeholderTextColor={C.textMuted} multiline maxLength={600} />
            <Text style={cs.fieldLabel}>MATÉRIA (opcional)</Text>
            <TextInput style={cs.input} value={materia} onChangeText={setMateria}
              placeholder="Ex: Redes de Computadores" placeholderTextColor={C.textMuted} maxLength={60} />
            <TouchableOpacity
              style={[cs.saveBtn, !isValid && cs.saveBtnDisabled]}
              onPress={() => isValid && onSave({ frente: frente.trim(), verso: verso.trim(), materia: materia.trim() })}
              disabled={!isValid} activeOpacity={0.8}>
              <Text style={cs.saveBtnText}>{initial ? 'Salvar alterações' : 'Criar card'}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
//  Modal de importação de arquivo
// ─────────────────────────────────────────────────────────────────────────────
function ImportModal({ visible, decks, onImport, onClose }) {
  const [step,       setStep]    = useState('pick');
  const [parsed,     setParsed]  = useState([]);
  const [format,     setFormat]  = useState('');
  const [filename,   setFilename]= useState('');
  const [targetDeck, setTarget]  = useState(null);
  const [newDeckName,setNewName] = useState('');
  const [loading,    setLoading] = useState(false);
  const [error,      setError]   = useState('');

  function reset() {
    setStep('pick'); setParsed([]); setFormat(''); setFilename('');
    setTarget(null); setNewName(''); setError('');
  }

  function handleClose() { reset(); onClose(); }

  async function pickFile() {
    setLoading(true);
    setError('');
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: ['text/plain', 'text/csv', 'application/csv', 'text/comma-separated-values', '*/*'],
        copyToCacheDirectory: true,
      });
      if (result.canceled || !result.assets?.length) { setLoading(false); return; }

      const asset = result.assets[0];
      // Sanitiza nome do arquivo — remove caracteres de controle / path traversal
      const rawName = asset.name ?? 'arquivo';
      const name = rawName.replace(/[\\/:*?"<>|\x00-\x1F]/g, '_').slice(0, 120);
      setFilename(name);

      // Limite de 2 MB antes de ler o conteúdo (evita OOM com arquivos gigantes)
      const MAX_BYTES = 2 * 1024 * 1024;
      const info = await FileSystem.getInfoAsync(asset.uri);
      if (info.size > MAX_BYTES) {
        setError(`Arquivo muito grande (${(info.size / 1024 / 1024).toFixed(1)} MB). Limite: 2 MB.`);
        setLoading(false);
        return;
      }

      const content = await FileSystem.readAsStringAsync(asset.uri, {
        encoding: FileSystem.EncodingType.UTF8,
      });
      const { cards, format: fmt } = parseFile(content, name);

      if (cards.length === 0) {
        setError('Nenhum card encontrado. Verifique o formato do arquivo.');
      } else {
        setParsed(cards.slice(0, 500));
        setFormat(fmt);
        setStep('preview');
      }
    } catch (e) {
      setError('Não foi possível ler o arquivo. Certifique-se de que é um .txt ou .csv de texto puro.');
    } finally {
      setLoading(false);
    }
  }

  function handleConfirm() {
    let deck = targetDeck;
    if (!deck) {
      const name = newDeckName.trim() || filename.replace(/\.[^.]+$/, '') || 'Importado';
      deck = { id: genId(), name, createdAt: Date.now(), isNew: true };
    }
    onImport(parsed, deck);
    reset();
  }

  if (!visible) return null;

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={handleClose}>
      <View style={cs.modalOverlay}>
        <View style={[cs.modalSheet, { maxHeight: '90%' }]}>
          <View style={cs.modalHeader}>
            <Text style={cs.modalTitle}>Importar arquivo</Text>
            <TouchableOpacity style={cs.modalClose} onPress={handleClose}>
              <X color={C.textDim} size={18} />
            </TouchableOpacity>
          </View>

          {step === 'pick' && (
            <ScrollView showsVerticalScrollIndicator={false}>
              <Text style={cs.importSectionLabel}>FORMATOS SUPORTADOS</Text>
              {[
                ['CSV / TSV', 'frente,verso,materia  ou  frente;verso;materia'],
                ['Anki',      'frente[tab]verso[tab]materia  (exportar como Notes)'],
                ['TXT pipes', 'frente|verso|materia  (uma por linha)'],
                ['Q/A',       'Q: pergunta\nA: resposta  (separar por linha em branco)'],
              ].map(([fmt, ex]) => (
                <View key={fmt} style={cs.formatRow}>
                  <Text style={cs.formatName}>{fmt}</Text>
                  <Text style={cs.formatEx}>{ex}</Text>
                </View>
              ))}
              {error ? <Text style={cs.importError}>{error}</Text> : null}
              <TouchableOpacity style={cs.pickBtn} onPress={pickFile} disabled={loading} activeOpacity={0.85}>
                {loading
                  ? <ActivityIndicator color={C.bg} size="small" />
                  : <><Upload color={C.bg} size={18} /><Text style={cs.pickBtnText}>Escolher arquivo</Text></>}
              </TouchableOpacity>
            </ScrollView>
          )}

          {step === 'preview' && (
            <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }}>
              <View style={cs.previewHeader}>
                <CheckCircle color={C.neon} size={18} />
                <Text style={cs.previewFound}>{parsed.length} cards encontrados</Text>
                <Text style={cs.previewFormat}>Formato: {format}</Text>
              </View>

              {parsed.slice(0, 5).map((c, i) => (
                <View key={i} style={cs.previewCard}>
                  <Text style={cs.previewFrente} numberOfLines={2}>{c.frente}</Text>
                  <Text style={cs.previewVerso}  numberOfLines={2}>{c.verso}</Text>
                  {c.materia ? <Text style={cs.previewMateria}>{c.materia}</Text> : null}
                </View>
              ))}
              {parsed.length > 5 && (
                <Text style={cs.previewMore}>+ {parsed.length - 5} cards não mostrados...</Text>
              )}

              <Text style={[cs.importSectionLabel, { marginTop: 20 }]}>IMPORTAR PARA</Text>

              {decks.map(d => (
                <TouchableOpacity key={d.id}
                  style={[cs.deckOption, targetDeck?.id === d.id && cs.deckOptionActive]}
                  onPress={() => { setTarget(d); setNewName(''); }}>
                  <Folder color={targetDeck?.id === d.id ? C.neon : C.textDim} size={16} />
                  <Text style={[cs.deckOptionText, targetDeck?.id === d.id && { color: C.neon }]}>{d.name}</Text>
                </TouchableOpacity>
              ))}

              <TouchableOpacity style={[cs.deckOption, !targetDeck && cs.deckOptionActive]}
                onPress={() => setTarget(null)} activeOpacity={0.8}>
                <Plus color={!targetDeck ? C.neon : C.textDim} size={16} />
                <TextInput
                  style={cs.newDeckInput}
                  placeholder={`Novo deck: ${filename.replace(/\.[^.]+$/, '') || 'Importado'}`}
                  placeholderTextColor={C.textMuted}
                  value={newDeckName}
                  onChangeText={(t) => { setNewName(t); setTarget(null); }}
                  maxLength={40}
                />
              </TouchableOpacity>

              <TouchableOpacity style={cs.saveBtn} onPress={handleConfirm} activeOpacity={0.85}>
                <Text style={cs.saveBtnText}>Importar {parsed.length} cards</Text>
              </TouchableOpacity>
              <View style={{ height: 20 }} />
            </ScrollView>
          )}
        </View>
      </View>
    </Modal>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
//  Modal de opções do deck (renomear / excluir)
// ─────────────────────────────────────────────────────────────────────────────
function DeckActionModal({ visible, deck, onRename, onDelete, onClose }) {
  const [renaming, setRenaming] = useState(false);
  const [name,     setName]     = useState('');

  useEffect(() => {
    if (visible) { setRenaming(false); setName(deck?.name ?? ''); }
  }, [visible, deck]);

  if (!visible || !deck) return null;

  if (renaming) {
    return (
      <Modal visible transparent animationType="slide" onRequestClose={onClose}>
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
          <View style={cs.modalOverlay}>
            <View style={cs.modalSheet}>
              <View style={cs.modalHeader}>
                <Text style={cs.modalTitle}>Renomear deck</Text>
                <TouchableOpacity style={cs.modalClose} onPress={onClose}>
                  <X color={C.textDim} size={18} />
                </TouchableOpacity>
              </View>
              <TextInput
                style={cs.input}
                value={name}
                onChangeText={setName}
                autoFocus
                maxLength={40}
                placeholderTextColor={C.textMuted}
                placeholder="Novo nome"
              />
              <TouchableOpacity
                style={[cs.saveBtn, !name.trim() && cs.saveBtnDisabled]}
                onPress={() => { if (name.trim()) onRename(name.trim()); }}
                disabled={!name.trim()}
                activeOpacity={0.8}>
                <Text style={cs.saveBtnText}>Salvar nome</Text>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    );
  }

  return (
    <Modal visible transparent animationType="slide" onRequestClose={onClose}>
      <TouchableOpacity style={cs.modalOverlay} activeOpacity={1} onPress={onClose}>
        <View style={cs.actionSheet}>
          <Text style={cs.actionSheetTitle} numberOfLines={1}>{deck.name}</Text>
          <TouchableOpacity style={cs.actionSheetItem} onPress={() => setRenaming(true)}>
            <PenLine color={C.text} size={18} />
            <Text style={cs.actionSheetItemText}>Renomear</Text>
          </TouchableOpacity>
          <View style={cs.actionSheetDivider} />
          <TouchableOpacity style={cs.actionSheetItem} onPress={onDelete}>
            <Trash2 color={C.red} size={18} />
            <Text style={[cs.actionSheetItemText, { color: C.red }]}>Excluir deck</Text>
          </TouchableOpacity>
          <TouchableOpacity style={cs.actionSheetCancelBtn} onPress={onClose}>
            <Text style={cs.actionSheetCancelText}>Cancelar</Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    </Modal>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
//  Modal de mover card para outro deck
// ─────────────────────────────────────────────────────────────────────────────
function MoveCardModal({ visible, card, decks, onMove, onClose }) {
  if (!visible || !card) return null;
  const others = decks.filter(d => d.id !== card.deckId);

  return (
    <Modal visible transparent animationType="slide" onRequestClose={onClose}>
      <View style={cs.modalOverlay}>
        <View style={[cs.modalSheet, { maxHeight: '75%' }]}>
          <View style={cs.modalHeader}>
            <Text style={cs.modalTitle}>Mover card para...</Text>
            <TouchableOpacity style={cs.modalClose} onPress={onClose}>
              <X color={C.textDim} size={18} />
            </TouchableOpacity>
          </View>
          {others.length === 0 ? (
            <Text style={{ color: C.textMuted, textAlign: 'center', paddingVertical: 24, fontSize: 14 }}>
              Crie outro deck para poder mover este card.
            </Text>
          ) : (
            <ScrollView showsVerticalScrollIndicator={false}>
              {others.map(d => (
                <TouchableOpacity key={d.id}
                  style={cs.deckOption}
                  onPress={() => onMove(card.id, d.id, d.name)}
                  activeOpacity={0.8}>
                  <Folder color={C.neon} size={16} />
                  <Text style={[cs.deckOptionText, { color: C.text }]}>{d.name}</Text>
                </TouchableOpacity>
              ))}
              <View style={{ height: 12 }} />
            </ScrollView>
          )}
        </View>
      </View>
    </Modal>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
//  Tela de estudo com flip
// ─────────────────────────────────────────────────────────────────────────────
function StudyScreen({ deck, cards, onBack }) {
  const [idx,     setIdx]  = useState(0);
  const [flipped, setFlip] = useState(false);
  const card = cards[idx];
  if (!card) return null;

  return (
    <View style={cs.studyWrap}>
      <View style={cs.studyTopBar}>
        <TouchableOpacity onPress={onBack} style={cs.backBtn}>
          <ChevronLeft color={C.text} size={22} />
          <Text style={cs.backText}>{deck.name}</Text>
        </TouchableOpacity>
        <Text style={cs.studyCounter}>{idx + 1} / {cards.length}</Text>
      </View>

      <TouchableOpacity style={[cs.studyCard, flipped && cs.studyCardBack]}
        onPress={() => setFlip(f => !f)} activeOpacity={0.9}>
        <Text style={cs.studyFaceLabel}>{flipped ? 'RESPOSTA' : 'PERGUNTA'}</Text>
        <Text style={[cs.studyText, flipped && { color: C.purpleLight }]}>
          {flipped ? card.verso : card.frente}
        </Text>
        {card.materia ? <Text style={cs.studyMateria}>{card.materia}</Text> : null}
        <Text style={cs.studyHint}>{flipped ? 'Toque para ver a pergunta' : 'Toque para revelar'}</Text>
      </TouchableOpacity>

      <View style={cs.studyNav}>
        <TouchableOpacity style={cs.navBtn}
          onPress={() => { setIdx(i => Math.max(0, i - 1)); setFlip(false); }}
          disabled={idx === 0}>
          <ChevronLeft color={idx === 0 ? C.textMuted : C.text} size={22} />
          <Text style={[cs.navBtnText, idx === 0 && { color: C.textMuted }]}>Anterior</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[cs.navBtn, { flexDirection: 'row-reverse' }]}
          onPress={() => { setIdx(i => Math.min(cards.length - 1, i + 1)); setFlip(false); }}
          disabled={idx === cards.length - 1}>
          <ChevronLeft color={idx === cards.length - 1 ? C.textMuted : C.text} size={22}
            style={{ transform: [{ scaleX: -1 }] }} />
          <Text style={[cs.navBtnText, idx === cards.length - 1 && { color: C.textMuted }]}>Próximo</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
//  Tela de cards de um deck
// ─────────────────────────────────────────────────────────────────────────────
function DeckScreen({ deck, cards, onBack, onAddCard, onEditCard, onDeleteCard, onMoveCard, onStudy }) {
  const deckCards = cards.filter(c => c.deckId === deck.id);

  return (
    <View style={{ flex: 1 }}>
      <View style={cs.screenHeader}>
        <TouchableOpacity onPress={onBack} style={cs.backBtn}>
          <ChevronLeft color={C.text} size={22} />
          <Text style={cs.backText}>Meus Decks</Text>
        </TouchableOpacity>
        <Text style={cs.screenTitle} numberOfLines={1}>{deck.name}</Text>
        {deckCards.length > 0 && (
          <TouchableOpacity style={cs.studyBtn} onPress={onStudy}>
            <BookOpen color={C.neon} size={15} />
            <Text style={cs.studyBtnText}>Estudar</Text>
          </TouchableOpacity>
        )}
      </View>

      {deckCards.length === 0 ? (
        <View style={cs.empty}>
          <FileText color={C.textMuted} size={46} strokeWidth={1} />
          <Text style={cs.emptyTitle}>Deck vazio</Text>
          <Text style={cs.emptyDesc}>Crie cards manualmente ou importe um arquivo .csv / .txt.</Text>
        </View>
      ) : (
        <ScrollView contentContainerStyle={cs.list} showsVerticalScrollIndicator={false}>
          {deckCards.map(card => (
            <View key={card.id} style={cs.cardItem}>
              <TouchableOpacity style={cs.cardContent} activeOpacity={0.8}>
                <Text style={cs.cardFrente} numberOfLines={2}>{card.frente}</Text>
                <Text style={cs.cardVerso}  numberOfLines={2}>{card.verso}</Text>
                {card.materia ? <Text style={cs.cardMateria}>{card.materia}</Text> : null}
              </TouchableOpacity>
              <View style={cs.cardItemActions}>
                <TouchableOpacity style={cs.iconBtn} onPress={() => onEditCard(card)}>
                  <PenLine color={C.textDim} size={15} />
                </TouchableOpacity>
                <TouchableOpacity style={cs.iconBtn} onPress={() => onMoveCard(card)}>
                  <ArrowRightLeft color={C.textMuted} size={14} />
                </TouchableOpacity>
                <TouchableOpacity style={cs.iconBtn} onPress={() => onDeleteCard(card.id)}>
                  <Trash2 color={C.red} size={15} />
                </TouchableOpacity>
              </View>
            </View>
          ))}
          <View style={{ height: 100 }} />
        </ScrollView>
      )}

      <TouchableOpacity style={cs.fab} onPress={onAddCard} activeOpacity={0.85}>
        <Plus color={C.bg} size={24} strokeWidth={2.5} />
      </TouchableOpacity>
    </View>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
//  Lista de decks (tela inicial do recurso)
// ─────────────────────────────────────────────────────────────────────────────
function DeckListScreen({
  decks,
  cards,
  onOpenDeck,
  onCreateDeck,
  onDeckOptions,
  onImport,
  onClose,
  shouldShowAds = false,
  requestNonPersonalizedAdsOnly = true,
  bannerDeckListAdUnitId = null,
}) {
  const [newName,    setNewName]  = useState('');
  const [showCreate, setCreate]   = useState(false);

  function handleCreate() {
    const name = newName.trim();
    if (!name) return;
    onCreateDeck(name);
    setNewName('');
    setCreate(false);
  }

  return (
    <View style={{ flex: 1 }}>
      <View style={cs.screenHeader}>
        <Text style={[cs.screenTitle, { flex: 1 }]}>Meus Decks</Text>
        <TouchableOpacity style={cs.importHeaderBtn} onPress={onImport}>
          <Upload color={C.neon} size={15} />
          <Text style={cs.importHeaderBtnText}>Importar</Text>
        </TouchableOpacity>
        <TouchableOpacity style={cs.closeBtn} onPress={onClose}>
          <X color={C.textDim} size={18} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={cs.list} showsVerticalScrollIndicator={false}>
        {decks.length === 0 && !showCreate && (
          <View style={cs.empty}>
            <FolderOpen color={C.textMuted} size={52} strokeWidth={1} />
            <Text style={cs.emptyTitle}>Nenhum deck ainda</Text>
            <Text style={cs.emptyDesc}>
              Crie um deck para organizar seus flashcards,{'\n'}
              ou importe um arquivo .csv / .txt / Anki.
            </Text>
          </View>
        )}

        {decks.map(deck => {
          const count = cards.filter(c => c.deckId === deck.id).length;
          return (
            <TouchableOpacity key={deck.id} style={cs.deckItem}
              onPress={() => onOpenDeck(deck)} activeOpacity={0.8}>
              <View style={cs.deckIcon}>
                <Folder color={C.neon} size={22} strokeWidth={1.5} />
              </View>
              <View style={cs.deckInfo}>
                <Text style={cs.deckName}>{deck.name}</Text>
                <Text style={cs.deckCount}>{count} card{count !== 1 ? 's' : ''}</Text>
              </View>
              <TouchableOpacity style={cs.iconBtn} onPress={() => onDeckOptions(deck)}>
                <MoreVertical color={C.textMuted} size={16} />
              </TouchableOpacity>
            </TouchableOpacity>
          );
        })}

        {shouldShowAds && (
          <AdBanner
            adUnitId={bannerDeckListAdUnitId}
            requestNonPersonalizedAdsOnly={requestNonPersonalizedAdsOnly}
          />
        )}

        {showCreate && (
          <View style={cs.createRow}>
            <TextInput
              style={[cs.input, { flex: 1, marginBottom: 0, minHeight: 44 }]}
              placeholder="Nome do deck"
              placeholderTextColor={C.textMuted}
              value={newName}
              onChangeText={setNewName}
              autoFocus
              maxLength={40}
              onSubmitEditing={handleCreate}
            />
            <TouchableOpacity style={cs.createConfirmBtn} onPress={handleCreate}>
              <CheckCircle color={C.neon} size={22} />
            </TouchableOpacity>
            <TouchableOpacity style={cs.createConfirmBtn}
              onPress={() => { setCreate(false); setNewName(''); }}>
              <X color={C.textMuted} size={22} />
            </TouchableOpacity>
          </View>
        )}
        <View style={{ height: 100 }} />
      </ScrollView>

      <TouchableOpacity style={cs.fab} onPress={() => setCreate(true)} activeOpacity={0.85}>
        <Plus color={C.bg} size={24} strokeWidth={2.5} />
      </TouchableOpacity>
    </View>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
//  Componente principal exportado
// ─────────────────────────────────────────────────────────────────────────────
export default function CustomCards({
  onClose,
  shouldShowAds = false,
  requestNonPersonalizedAdsOnly = true,
  bannerDeckListAdUnitId = null,
}) {
  const [decks,        setDecks]        = useState([]);
  const [cards,        setCards]        = useState([]);
  const [loaded,       setLoaded]       = useState(false);
  const [activeDeck,   setActiveDeck]   = useState(null);
  const [studyingDeck, setStudyingDeck] = useState(null);
  const [showForm,     setShowForm]     = useState(false);
  const [editingCard,  setEditingCard]  = useState(null);
  const [showImport,       setShowImport]      = useState(false);
  const [deckActionTarget, setDeckAction]      = useState(null);
  const [moveCardTarget,   setMoveCardTarget]  = useState(null);

  useEffect(() => {
    loadData()
      .then(({ decks: d, cards: c }) => { setDecks(d); setCards(c); })
      .catch(() => {})
      .finally(() => setLoaded(true));
  }, []);

  useEffect(() => {
    if (loaded) AsyncStorage.setItem(DECKS_KEY, JSON.stringify(decks)).catch(() => {});
  }, [decks, loaded]);

  useEffect(() => {
    if (loaded) AsyncStorage.setItem(CARDS_KEY, JSON.stringify(cards)).catch(() => {});
  }, [cards, loaded]);

  const handleCreateDeck = useCallback((name) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setDecks(prev => [{ id: genId(), name, createdAt: Date.now() }, ...prev]);
  }, []);

  const handleDeleteDeck = useCallback((deckId, deckName) => {
    const count = cards.filter(c => c.deckId === deckId).length;
    Alert.alert(
      `Excluir "${deckName}"?`,
      count > 0
        ? `Este deck tem ${count} card${count > 1 ? 's' : ''}. Todos serão apagados.`
        : 'Este deck está vazio.',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Excluir', style: 'destructive',
          onPress: () => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
            setDecks(prev => prev.filter(d => d.id !== deckId));
            setCards(prev => prev.filter(c => c.deckId !== deckId));
            if (activeDeck?.id === deckId) setActiveDeck(null);
          },
        },
      ],
    );
  }, [cards, activeDeck]);

  const handleRenameDeck = useCallback((deckId, newName) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setDecks(prev => prev.map(d => d.id === deckId ? { ...d, name: newName } : d));
    if (activeDeck?.id === deckId) setActiveDeck(prev => ({ ...prev, name: newName }));
    setDeckAction(null);
  }, [activeDeck]);

  const handleMoveCard = useCallback((cardId, toDeckId, toDeckName) => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setCards(prev => prev.map(c => c.id === cardId ? { ...c, deckId: toDeckId } : c));
    setMoveCardTarget(null);
    Alert.alert('Card movido', `Card movido para "${toDeckName}".`);
  }, []);

  const handleSaveCard = useCallback(({ frente, verso, materia }) => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    if (editingCard) {
      setCards(prev => prev.map(c =>
        c.id === editingCard.id ? { ...c, frente, verso, materia } : c,
      ));
    } else {
      setCards(prev => [...prev, {
        id: genId(), deckId: activeDeck.id,
        frente, verso, materia, createdAt: Date.now(),
      }]);
    }
    setShowForm(false);
    setEditingCard(null);
  }, [editingCard, activeDeck]);

  const handleDeleteCard = useCallback((id) => {
    Alert.alert('Excluir card?', 'Esta ação não pode ser desfeita.', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir', style: 'destructive',
        onPress: () => {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
          setCards(prev => prev.filter(c => c.id !== id));
        },
      },
    ]);
  }, []);

  const handleImport = useCallback((parsedCards, deck) => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    if (deck.isNew) {
      const { isNew, ...cleanDeck } = deck;
      setDecks(prev => [cleanDeck, ...prev]);
    }
    const newCards = parsedCards.map(c => ({
      id: genId(), deckId: deck.id,
      frente: c.frente, verso: c.verso, materia: c.materia ?? '',
      createdAt: Date.now(),
    }));
    setCards(prev => [...prev, ...newCards]);
    setShowImport(false);
    Alert.alert('Importação concluída', `${newCards.length} cards importados para "${deck.name}".`);
  }, []);

  if (!loaded) {
    return (
      <SafeAreaView style={cs.root} edges={['top', 'bottom']}>
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          <ActivityIndicator color={C.neon} size="large" />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={cs.root} edges={['top', 'bottom']}>
      {studyingDeck ? (
        <StudyScreen
          deck={studyingDeck}
          cards={cards.filter(c => c.deckId === studyingDeck.id)}
          onBack={() => setStudyingDeck(null)}
        />
      ) : activeDeck ? (
        <DeckScreen
          deck={activeDeck}
          cards={cards}
          onBack={() => setActiveDeck(null)}
          onAddCard={() => { setEditingCard(null); setShowForm(true); }}
          onEditCard={(c) => { setEditingCard(c); setShowForm(true); }}
          onDeleteCard={handleDeleteCard}
          onMoveCard={(c) => setMoveCardTarget(c)}
          onStudy={() => setStudyingDeck(activeDeck)}
        />
      ) : (
        <DeckListScreen
          decks={decks}
          cards={cards}
          onOpenDeck={setActiveDeck}
          onCreateDeck={handleCreateDeck}
          onDeckOptions={(deck) => setDeckAction(deck)}
          onImport={() => setShowImport(true)}
          onClose={onClose}
          shouldShowAds={shouldShowAds}
          requestNonPersonalizedAdsOnly={requestNonPersonalizedAdsOnly}
          bannerDeckListAdUnitId={bannerDeckListAdUnitId}
        />
      )}

      <CardFormModal
        visible={showForm}
        initial={editingCard}
        onSave={handleSaveCard}
        onClose={() => { setShowForm(false); setEditingCard(null); }}
      />

      <ImportModal
        visible={showImport}
        decks={decks}
        onImport={handleImport}
        onClose={() => setShowImport(false)}
      />

      <DeckActionModal
        visible={!!deckActionTarget}
        deck={deckActionTarget}
        onRename={(name) => handleRenameDeck(deckActionTarget.id, name)}
        onDelete={() => { setDeckAction(null); handleDeleteDeck(deckActionTarget.id, deckActionTarget.name); }}
        onClose={() => setDeckAction(null)}
      />

      <MoveCardModal
        visible={!!moveCardTarget}
        card={moveCardTarget}
        decks={decks}
        onMove={handleMoveCard}
        onClose={() => setMoveCardTarget(null)}
      />
    </SafeAreaView>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
//  Estilos
// ─────────────────────────────────────────────────────────────────────────────
const cs = StyleSheet.create({
  root:         { flex: 1, backgroundColor: C.bg },

  screenHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: C.border, gap: 8 },
  screenTitle:  { fontSize: 18, fontWeight: '900', color: C.text },
  backBtn:      { flexDirection: 'row', alignItems: 'center', gap: 2 },
  backText:     { fontSize: 14, color: C.text, fontWeight: '600' },
  closeBtn:     { width: 34, height: 34, borderRadius: 17, backgroundColor: C.surface2, alignItems: 'center', justifyContent: 'center' },
  studyBtn:     { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: C.neonDim, borderWidth: 1, borderColor: C.neonBorder, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 },
  studyBtnText: { fontSize: 13, color: C.neon, fontWeight: '700' },
  importHeaderBtn: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: C.neonDim, borderWidth: 1, borderColor: C.neonBorder, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 },
  importHeaderBtnText: { fontSize: 13, color: C.neon, fontWeight: '700' },

  list:         { paddingHorizontal: 20, paddingTop: 12, gap: 10 },

  deckItem:     { flexDirection: 'row', alignItems: 'center', backgroundColor: C.surface, borderRadius: 14, borderWidth: 1, borderColor: C.border, padding: 14, gap: 14 },
  deckIcon:     { width: 44, height: 44, borderRadius: 12, backgroundColor: C.neonDim, borderWidth: 1, borderColor: C.neonBorder, alignItems: 'center', justifyContent: 'center' },
  deckInfo:     { flex: 1, gap: 3 },
  deckName:     { fontSize: 15, fontWeight: '800', color: C.text },
  deckCount:    { fontSize: 12, color: C.textMuted },
  createRow:    { flexDirection: 'row', alignItems: 'center', gap: 8 },
  createConfirmBtn: { padding: 8 },

  cardItem:     { flexDirection: 'row', alignItems: 'center', backgroundColor: C.surface, borderRadius: 14, borderWidth: 1, borderColor: C.border, overflow: 'hidden' },
  cardContent:  { flex: 1, padding: 14, gap: 4 },
  cardFrente:   { fontSize: 14, color: C.text, fontWeight: '700' },
  cardVerso:    { fontSize: 12, color: C.textDim },
  cardMateria:  { fontSize: 11, color: C.neon, marginTop: 2, fontWeight: '600' },
  cardItemActions: { flexDirection: 'column', paddingHorizontal: 12, gap: 12, borderLeftWidth: 1, borderLeftColor: C.border, paddingVertical: 14 },
  iconBtn:      { padding: 4 },

  empty:        { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12, paddingHorizontal: 40, paddingTop: 60 },
  emptyTitle:   { fontSize: 17, color: C.text, fontWeight: '700' },
  emptyDesc:    { fontSize: 13, color: C.textMuted, textAlign: 'center', lineHeight: 20 },

  fab:          { position: 'absolute', bottom: 28, right: 24, width: 58, height: 58, borderRadius: 29, backgroundColor: C.neon, alignItems: 'center', justifyContent: 'center', elevation: 8 },

  studyWrap:    { flex: 1, paddingHorizontal: 20, paddingBottom: 16, gap: 14 },
  studyTopBar:  { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 10 },
  studyCard:    { flex: 1, backgroundColor: C.cardFront, borderRadius: 24, borderWidth: 1.5, borderColor: C.neonBorder, padding: 28, alignItems: 'center', justifyContent: 'center', gap: 18 },
  studyCardBack:{ backgroundColor: C.cardBack, borderColor: C.purpleBorder },
  studyFaceLabel: { fontSize: 10, fontWeight: '800', color: C.neon, letterSpacing: 2.5 },
  studyText:    { fontSize: 20, fontWeight: '700', color: C.text, textAlign: 'center', lineHeight: 30 },
  studyMateria: { fontSize: 12, color: C.textMuted, textAlign: 'center' },
  studyHint:    { fontSize: 11, color: C.textMuted, fontStyle: 'italic' },
  studyCounter: { fontSize: 14, color: C.textMuted, fontWeight: '700' },
  studyNav:     { flexDirection: 'row', justifyContent: 'space-between' },
  navBtn:       { flexDirection: 'row', alignItems: 'center', gap: 4, padding: 10 },
  navBtnText:   { fontSize: 14, color: C.text, fontWeight: '600' },

  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.82)', justifyContent: 'flex-end' },
  modalSheet:   { backgroundColor: C.surface, borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24, paddingBottom: Platform.OS === 'ios' ? 40 : 28, gap: 10 },
  modalHeader:  { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  modalTitle:   { fontSize: 17, fontWeight: '800', color: C.text },
  modalClose:   { width: 32, height: 32, borderRadius: 16, backgroundColor: C.surface2, alignItems: 'center', justifyContent: 'center' },
  fieldLabel:   { fontSize: 10, color: C.textMuted, letterSpacing: 1.5, fontWeight: '700', marginTop: 4 },
  input:        { backgroundColor: C.surface2, borderWidth: 1, borderColor: C.border, borderRadius: 12, padding: 12, color: C.text, fontSize: 14, minHeight: 48 },
  inputTall:    { minHeight: 90 },
  saveBtn:      { backgroundColor: C.neon, borderRadius: 14, paddingVertical: 14, alignItems: 'center', marginTop: 8 },
  saveBtnDisabled: { opacity: 0.4 },
  saveBtnText:  { fontSize: 15, fontWeight: '800', color: C.bg },

  importSectionLabel: { fontSize: 10, fontWeight: '700', color: C.textMuted, letterSpacing: 1.5, marginBottom: 8, marginTop: 4 },
  formatRow:    { backgroundColor: C.surface2, borderRadius: 10, padding: 12, marginBottom: 8, gap: 4 },
  formatName:   { fontSize: 13, fontWeight: '700', color: C.neon },
  formatEx:     { fontSize: 11, color: C.textMuted, fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace' },
  importError:  { color: C.red, fontSize: 13, marginVertical: 8 },
  pickBtn:      { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, backgroundColor: C.neon, borderRadius: 14, paddingVertical: 14, marginTop: 12 },
  pickBtnText:  { fontSize: 15, fontWeight: '800', color: C.bg },

  previewHeader:{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 },
  previewFound: { fontSize: 15, fontWeight: '800', color: C.neon },
  previewFormat:{ fontSize: 12, color: C.textMuted, marginLeft: 'auto' },
  previewCard:  { backgroundColor: C.surface2, borderRadius: 10, padding: 12, marginBottom: 6, gap: 4 },
  previewFrente:{ fontSize: 13, fontWeight: '700', color: C.text },
  previewVerso: { fontSize: 12, color: C.textDim },
  previewMateria: { fontSize: 11, color: C.neon },
  previewMore:  { fontSize: 12, color: C.textMuted, textAlign: 'center', marginVertical: 8 },
  deckOption:   { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 12, borderRadius: 12, borderWidth: 1, borderColor: C.border, marginBottom: 6 },
  deckOptionActive: { borderColor: C.neonBorder, backgroundColor: C.neonDim },
  deckOptionText: { fontSize: 14, color: C.textDim, fontWeight: '600' },
  newDeckInput: { flex: 1, color: C.text, fontSize: 14, padding: 0 },

  // Action sheet
  actionSheet:         { backgroundColor: C.surface, borderTopLeftRadius: 24, borderTopRightRadius: 24, overflow: 'hidden', paddingBottom: Platform.OS === 'ios' ? 40 : 20 },
  actionSheetTitle:    { fontSize: 13, color: C.textMuted, fontWeight: '700', textAlign: 'center', paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: C.border, paddingHorizontal: 24 },
  actionSheetItem:     { flexDirection: 'row', alignItems: 'center', gap: 14, paddingHorizontal: 24, paddingVertical: 16 },
  actionSheetItemText: { fontSize: 16, color: C.text, fontWeight: '600' },
  actionSheetDivider:  { height: 1, backgroundColor: C.border, marginHorizontal: 20 },
  actionSheetCancelBtn:{ paddingVertical: 16, alignItems: 'center', borderTopWidth: 1, borderTopColor: C.border, marginTop: 8 },
  actionSheetCancelText: { fontSize: 15, color: C.textDim, fontWeight: '600' },
});
