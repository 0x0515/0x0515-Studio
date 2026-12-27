import React, { useMemo, useState } from 'react';
import { Alert, Image, Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Slider from '@react-native-community/slider';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius } from './theme';
import { Eyebrow, IconButton, PrimaryButton, Surface } from './components';

export type SelectedImage = { uri: string; name: string; width?: number; height?: number };
type ToolTab = 'adjust' | 'filters' | 'crop' | 'transform';
type Props = { image: SelectedImage; onBack: () => void };
type AdjustKey = 'Exposure' | 'Brightness' | 'Contrast' | 'Highlights' | 'Shadows' | 'Saturation' | 'Temperature' | 'Tint' | 'Sharpness' | 'Vibrance';

const ADJUSTMENTS: { key: AdjustKey; icon: React.ComponentProps<typeof Ionicons>['name']; min: number; max: number; initial: number; unit?: string }[] = [
  { key: 'Exposure', icon: 'sunny-outline', min: -100, max: 100, initial: 0 },
  { key: 'Brightness', icon: 'sunny', min: -100, max: 100, initial: 0 },
  { key: 'Contrast', icon: 'contrast-outline', min: -100, max: 100, initial: 0 },
  { key: 'Highlights', icon: 'sunny-outline', min: -100, max: 100, initial: 0 },
  { key: 'Shadows', icon: 'moon-outline', min: -100, max: 100, initial: 0 },
  { key: 'Saturation', icon: 'color-palette-outline', min: -100, max: 100, initial: 0 },
  { key: 'Temperature', icon: 'thermometer-outline', min: -100, max: 100, initial: 0 },
  { key: 'Tint', icon: 'color-filter-outline', min: -100, max: 100, initial: 0 },
  { key: 'Sharpness', icon: 'aperture-outline', min: 0, max: 100, initial: 0 },
  { key: 'Vibrance', icon: 'color-wand-outline', min: -100, max: 100, initial: 0 },
];
const FILTERS = [
  { name: 'Original', color: '#48515D', icon: 'aperture' as const },
  { name: 'Noir', color: '#73777B', icon: 'moon' as const },
  { name: 'Golden', color: '#B88A52', icon: 'sunny' as const },
  { name: 'Fade', color: '#9F9A91', icon: 'cloud' as const },
  { name: 'Cinema', color: '#657C78', icon: 'film' as const },
  { name: 'Vivid', color: '#9B6C69', icon: 'color-palette' as const },
  { name: 'Arctic', color: '#7995B4', icon: 'snow' as const },
];
const RATIOS = ['Original', '1:1', '4:5', '3:4', '16:9', '9:16'];
const RESOLUTIONS = ['Original size', 'Ultra · 4K', 'High · 2K', 'Full HD · 1080p', 'HD · 720p'];

function ToolTabButton({ active, label, icon, onPress }: { active: boolean; label: string; icon: React.ComponentProps<typeof Ionicons>['name']; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={[styles.toolTab, active && styles.toolTabActive]}>
      <Ionicons name={icon} size={17} color={active ? colors.accent : colors.muted} />
      <Text style={[styles.toolTabText, active && { color: colors.text }]}>{label}</Text>
      {active ? <View style={styles.tabIndicator} /> : null}
    </Pressable>
  );
}

function ValueSlider({ label, icon, value, min, max, onChange, onReset }: { label: string; icon: React.ComponentProps<typeof Ionicons>['name']; value: number; min: number; max: number; onChange: (n: number) => void; onReset: () => void }) {
  return (
    <View style={styles.sliderBlock}>
      <View style={styles.sliderHeader}>
        <View style={styles.sliderNameRow}><View style={styles.sliderIcon}><Ionicons name={icon} size={15} color={colors.muted} /></View><Text style={styles.sliderLabel}>{label}</Text></View>
        <View style={styles.sliderValueRow}><Text style={styles.sliderValue}>{Math.round(value)}</Text><Pressable onPress={onReset} hitSlop={8}><Text style={styles.resetText}>RESET</Text></Pressable></View>
      </View>
      <Slider
        style={{ width: '100%', height: 31, marginTop: 4 }}
        minimumValue={min}
        maximumValue={max}
        value={value}
        onValueChange={onChange}
        minimumTrackTintColor={colors.accent}
        maximumTrackTintColor="#343D4B"
        thumbTintColor={colors.text}
        step={1}
      />
      <View style={styles.sliderRange}><Text style={styles.rangeText}>{min}</Text><View style={styles.rangeCenter} /><Text style={styles.rangeText}>{max}</Text></View>
    </View>
  );
}

export default function EditorScreen({ image, onBack }: Props) {
  const [tab, setTab] = useState<ToolTab>('adjust');
  const [adjustments, setAdjustments] = useState<Record<AdjustKey, number>>(() => Object.fromEntries(ADJUSTMENTS.map((a) => [a.key, a.initial])) as Record<AdjustKey, number>);
  const [filter, setFilter] = useState('Original');
  const [ratio, setRatio] = useState('Original');
  const [rotation, setRotation] = useState(0);
  const [flipX, setFlipX] = useState(false);
  const [flipY, setFlipY] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const [resolution, setResolution] = useState('Original size');
  const [format, setFormat] = useState<'JPG' | 'PNG'>('JPG');
  const [quality, setQuality] = useState(90);

  const fileLabel = useMemo(() => image.name.length > 25 ? `${image.name.slice(0, 22)}…` : image.name, [image.name]);
  const resetAll = () => {
    setAdjustments(Object.fromEntries(ADJUSTMENTS.map((a) => [a.key, a.initial])) as Record<AdjustKey, number>);
    setFilter('Original'); setRatio('Original'); setRotation(0); setFlipX(false); setFlipY(false);
  };

  const showExportNotice = () => {
    setExportOpen(false);
    Alert.alert('Export setup saved', 'The export interface is ready. The actual pixel processing and file export will be connected to the C++ image engine in the next implementation stage.');
  };

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <IconButton name="chevron-back" onPress={onBack} />
        <View style={{ flex: 1, alignItems: 'center' }}>
          <Text style={styles.headerTitle}>IMAGE EDITOR</Text>
          <Text style={styles.headerSub}>LOCAL PROJECT · UNSAVED CHANGES</Text>
        </View>
        <IconButton name="arrow-undo" onPress={resetAll} color={colors.muted} />
      </View>

      <View style={styles.fileRow}>
        <View style={styles.fileIcon}><Ionicons name="image" size={16} color={colors.accent} /></View>
        <View style={{ flex: 1 }}><Text style={styles.fileName}>{fileLabel}</Text><Text style={styles.fileMeta}>{image.width && image.height ? `${image.width} × ${image.height} px` : 'Imported image'} · Original</Text></View>
        <View style={styles.offlinePill}><View style={styles.liveDot} /><Text style={styles.offlineText}>LOCAL</Text></View>
      </View>

      <View style={styles.previewWrap}>
        <View style={styles.previewTopLine}><Eyebrow>CANVAS PREVIEW</Eyebrow><View style={styles.previewStatus}><View style={styles.statusDot} /><Text style={styles.previewStatusText}>LIVE PREVIEW UI</Text></View></View>
        <View style={styles.canvas}>
          <View style={styles.checkerA} /><View style={styles.checkerB} />
          <Image source={{ uri: image.uri }} resizeMode="contain" style={[styles.previewImage, { transform: [{ rotate: `${rotation}deg` }, { scaleX: flipX ? -1 : 1 }, { scaleY: flipY ? -1 : 1 }] }]} />
          {tab === 'crop' ? <View pointerEvents="none" style={styles.cropFrame}><View style={styles.cropGridV1} /><View style={styles.cropGridV2} /><View style={styles.cropGridH1} /><View style={styles.cropGridH2} /></View> : null}
          <View style={styles.canvasZoom}><Text style={styles.zoomText}>FIT</Text></View>
        </View>
        <View style={styles.canvasBottom}><Text style={styles.canvasHint}>{tab === 'crop' ? `Crop ratio · ${ratio}` : tab === 'transform' ? 'Transform preview' : `Selected look · ${filter}`}</Text><Text style={styles.canvasHint}>100%</Text></View>
      </View>

      <View style={styles.toolsPanel}>
        <View style={styles.tabRow}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 7 }}>
            <ToolTabButton active={tab === 'adjust'} label="Adjust" icon="options-outline" onPress={() => setTab('adjust')} />
            <ToolTabButton active={tab === 'filters'} label="Filters" icon="color-filter-outline" onPress={() => setTab('filters')} />
            <ToolTabButton active={tab === 'crop'} label="Crop" icon="crop-outline" onPress={() => setTab('crop')} />
            <ToolTabButton active={tab === 'transform'} label="Transform" icon="sync-outline" onPress={() => setTab('transform')} />
          </ScrollView>
        </View>

        {tab === 'adjust' ? (
          <ScrollView style={styles.toolContent} contentContainerStyle={{ paddingBottom: 14 }} showsVerticalScrollIndicator={false}>
            <View style={styles.sectionTitleRow}><Text style={styles.sectionTitle}>Light & colour</Text><Text style={styles.sectionCaption}>FINE TUNE YOUR IMAGE</Text></View>
            <View style={styles.adjustGrid}>
              {ADJUSTMENTS.map((item) => <ValueSlider key={item.key} label={item.key} icon={item.icon} value={adjustments[item.key]} min={item.min} max={item.max} onChange={(v) => setAdjustments((old) => ({ ...old, [item.key]: v }))} onReset={() => setAdjustments((old) => ({ ...old, [item.key]: item.initial }))} />)}
            </View>
          </ScrollView>
        ) : null}

        {tab === 'filters' ? (
          <View style={styles.toolContent}>
            <View style={styles.sectionTitleRow}><Text style={styles.sectionTitle}>Looks</Text><Text style={styles.sectionCaption}>CURATED PRESETS</Text></View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 12, paddingBottom: 10 }}>
              {FILTERS.map((item) => (
                <Pressable key={item.name} onPress={() => setFilter(item.name)} style={{ alignItems: 'center', gap: 8, width: 72 }}>
                  <View style={[styles.filterThumb, { backgroundColor: item.color }, filter === item.name && styles.filterThumbActive]}><Ionicons name={item.icon} size={25} color="#F5F4ED" /><View style={styles.filterShine} /></View>
                  <Text style={[styles.filterName, filter === item.name && { color: colors.accent, fontWeight: '800' }]}>{item.name}</Text>
                  {filter === item.name ? <View style={styles.filterSelected}><Ionicons name="checkmark" size={10} color={colors.bg} /></View> : <View style={{ height: 17 }} />}
                </Pressable>
              ))}
            </ScrollView>
            <View style={styles.presetInfo}><Ionicons name="sparkles-outline" size={16} color={colors.accent} /><Text style={styles.presetInfoText}>Import custom looks from a preset file in the next version.</Text></View>
          </View>
        ) : null}

        {tab === 'crop' ? (
          <View style={styles.toolContent}>
            <View style={styles.sectionTitleRow}><Text style={styles.sectionTitle}>Crop & aspect</Text><Text style={styles.sectionCaption}>FRAME YOUR SHOT</Text></View>
            <View style={styles.ratioRow}>{RATIOS.map((value) => <Pressable key={value} onPress={() => setRatio(value)} style={[styles.ratioButton, ratio === value && styles.ratioButtonActive]}><Text style={[styles.ratioText, ratio === value && { color: colors.bg }]}>{value}</Text></Pressable>)}</View>
            <View style={styles.cropActions}><Pressable onPress={() => setRotation((r) => (r - 90 + 360) % 360)} style={styles.cropAction}><Ionicons name="refresh" size={18} color={colors.text} /><Text style={styles.cropActionText}>Rotate left</Text></Pressable><Pressable onPress={() => setRotation((r) => (r + 90) % 360)} style={styles.cropAction}><Ionicons name="refresh-outline" size={18} color={colors.text} /><Text style={styles.cropActionText}>Rotate right</Text></Pressable></View>
          </View>
        ) : null}

        {tab === 'transform' ? (
          <View style={styles.toolContent}>
            <View style={styles.sectionTitleRow}><Text style={styles.sectionTitle}>Transform</Text><Text style={styles.sectionCaption}>ORIENTATION & FLIP</Text></View>
            <View style={styles.transformGrid}>
              <Pressable onPress={() => setRotation((r) => (r - 90 + 360) % 360)} style={styles.transformButton}><Ionicons name="rotate-left-outline" size={22} color={colors.text} /><Text style={styles.transformText}>Rotate left</Text></Pressable>
              <Pressable onPress={() => setRotation((r) => (r + 90) % 360)} style={styles.transformButton}><Ionicons name="rotate-right-outline" size={22} color={colors.text} /><Text style={styles.transformText}>Rotate right</Text></Pressable>
              <Pressable onPress={() => setFlipX((v) => !v)} style={[styles.transformButton, flipX && styles.transformButtonActive]}><Ionicons name="swap-horizontal-outline" size={22} color={flipX ? colors.accent : colors.text} /><Text style={styles.transformText}>Flip horizontal</Text></Pressable>
              <Pressable onPress={() => setFlipY((v) => !v)} style={[styles.transformButton, flipY && styles.transformButtonActive]}><Ionicons name="swap-vertical-outline" size={22} color={flipY ? colors.accent : colors.text} /><Text style={styles.transformText}>Flip vertical</Text></Pressable>
            </View>
          </View>
        ) : null}
      </View>

      <View style={styles.bottomBar}>
        <Pressable onPress={resetAll} style={styles.resetAllButton}><Ionicons name="refresh-outline" size={17} color={colors.muted} /><Text style={styles.resetAllText}>Reset</Text></Pressable>
        <PrimaryButton title="Export image" icon="download-outline" onPress={() => setExportOpen(true)} style={{ flex: 1 }} />
      </View>

      <Modal visible={exportOpen} animationType="slide" transparent onRequestClose={() => setExportOpen(false)}>
        <View style={styles.modalBackdrop}>
          <Pressable style={StyleSheet.absoluteFill} onPress={() => setExportOpen(false)} />
          <View style={styles.exportSheet}>
            <View style={styles.sheetHandle} />
            <View style={styles.exportHeader}><View><Eyebrow>FINAL OUTPUT</Eyebrow><Text style={styles.exportTitle}>Export image</Text></View><IconButton name="close" onPress={() => setExportOpen(false)} /></View>
            <Text style={styles.exportLabel}>Resolution</Text>
            <View style={styles.resolutionGrid}>{RESOLUTIONS.map((item) => <Pressable key={item} onPress={() => setResolution(item)} style={[styles.resolutionOption, resolution === item && styles.resolutionOptionActive]}><Text style={[styles.resolutionText, resolution === item && { color: colors.accent }]}>{item}</Text>{resolution === item ? <Ionicons name="checkmark-circle" size={16} color={colors.accent} /> : null}</Pressable>)}</View>
            <View style={styles.exportRow}><Text style={styles.exportLabel}>File format</Text><View style={styles.segmentGroup}>{(['JPG', 'PNG'] as const).map((item) => <Pressable key={item} onPress={() => setFormat(item)} style={[styles.segment, format === item && styles.segmentActive]}><Text style={[styles.segmentText, format === item && { color: colors.bg }]}>{item}</Text></Pressable>)}</View></View>
            {format === 'JPG' ? <View style={{ marginTop: 17 }}><View style={styles.qualityHeader}><Text style={styles.exportLabel}>Quality</Text><Text style={styles.qualityValue}>{quality}%</Text></View><Slider style={{ width: '100%', height: 30 }} minimumValue={50} maximumValue={100} step={1} value={quality} onValueChange={setQuality} minimumTrackTintColor={colors.accent} maximumTrackTintColor="#343D4B" thumbTintColor={colors.text} /></View> : null}
            <View style={styles.exportSummary}><Ionicons name="information-circle-outline" size={17} color={colors.accent} /><Text style={styles.exportSummaryText}>{resolution} · {format}{format === 'JPG' ? ` · ${quality}% quality` : ''}</Text></View>
            <PrimaryButton title="Continue to export" icon="download-outline" onPress={showExportNotice} style={{ marginTop: 18 }} />
            <Text style={styles.exportFootnote}>Export controls are designed; the native image engine will perform the actual processing and save.</Text>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  header: { paddingHorizontal: 17, paddingTop: 7, paddingBottom: 12, flexDirection: 'row', alignItems: 'center', gap: 10 },
  headerTitle: { color: colors.text, fontSize: 12, fontWeight: '900', letterSpacing: 1.3 },
  headerSub: { color: colors.subtle, fontSize: 8, fontWeight: '700', letterSpacing: 0.9, marginTop: 3 },
  fileRow: { marginHorizontal: 18, marginBottom: 12, flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: colors.surface, borderRadius: 15, borderWidth: 1, borderColor: colors.line, padding: 10 },
  fileIcon: { width: 35, height: 35, borderRadius: 11, backgroundColor: '#2B3527', alignItems: 'center', justifyContent: 'center' },
  fileName: { color: colors.text, fontSize: 12, fontWeight: '800' },
  fileMeta: { color: colors.muted, fontSize: 9, marginTop: 3 },
  offlinePill: { flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: '#20291C', borderRadius: 99, paddingHorizontal: 9, paddingVertical: 6 },
  liveDot: { height: 5, width: 5, borderRadius: 3, backgroundColor: colors.accent },
  offlineText: { color: colors.accent, fontWeight: '800', fontSize: 8, letterSpacing: 0.7 },
  previewWrap: { paddingHorizontal: 18 },
  previewTopLine: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 },
  previewStatus: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  statusDot: { width: 5, height: 5, borderRadius: 3, backgroundColor: colors.accent },
  previewStatusText: { color: colors.accent, fontSize: 8, fontWeight: '800', letterSpacing: 0.8 },
  canvas: { height: 250, borderRadius: 19, backgroundColor: '#10151D', borderWidth: 1, borderColor: '#2B3442', overflow: 'hidden', alignItems: 'center', justifyContent: 'center' },
  checkerA: { ...StyleSheet.absoluteFillObject, backgroundColor: '#121822' },
  checkerB: { position: 'absolute', width: 160, height: 160, borderRadius: 80, backgroundColor: 'rgba(197,243,107,0.035)' },
  previewImage: { width: '100%', height: '100%' },
  canvasZoom: { position: 'absolute', right: 10, bottom: 10, backgroundColor: 'rgba(11,13,18,0.78)', borderRadius: 8, paddingHorizontal: 8, paddingVertical: 5 },
  zoomText: { color: '#D7DDE6', fontSize: 9, fontWeight: '800' },
  canvasBottom: { flexDirection: 'row', justifyContent: 'space-between', paddingTop: 8, paddingBottom: 3 },
  canvasHint: { color: colors.subtle, fontSize: 9, fontWeight: '600' },
  cropFrame: { position: 'absolute', left: '9%', right: '9%', top: '8%', bottom: '8%', borderWidth: 1.5, borderColor: '#F4F6FA' },
  cropGridV1: { position: 'absolute', top: 0, bottom: 0, left: '33.33%', width: 1, backgroundColor: 'rgba(255,255,255,0.55)' },
  cropGridV2: { position: 'absolute', top: 0, bottom: 0, left: '66.66%', width: 1, backgroundColor: 'rgba(255,255,255,0.55)' },
  cropGridH1: { position: 'absolute', left: 0, right: 0, top: '33.33%', height: 1, backgroundColor: 'rgba(255,255,255,0.55)' },
  cropGridH2: { position: 'absolute', left: 0, right: 0, top: '66.66%', height: 1, backgroundColor: 'rgba(255,255,255,0.55)' },
  toolsPanel: { flex: 1, marginTop: 12, borderTopWidth: 1, borderTopColor: '#222A36', backgroundColor: '#0E1219' },
  tabRow: { paddingHorizontal: 14, borderBottomWidth: 1, borderBottomColor: '#222A36' },
  toolTab: { minWidth: 79, height: 50, paddingHorizontal: 9, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 7, position: 'relative' },
  toolTabActive: {},
  toolTabText: { color: colors.muted, fontSize: 11, fontWeight: '700' },
  tabIndicator: { position: 'absolute', height: 2, borderRadius: 2, bottom: 0, left: 14, right: 14, backgroundColor: colors.accent },
  toolContent: { paddingHorizontal: 19, paddingTop: 15, flex: 1 },
  sectionTitleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 },
  sectionTitle: { color: colors.text, fontSize: 15, fontWeight: '800' },
  sectionCaption: { color: colors.subtle, fontSize: 8, fontWeight: '800', letterSpacing: 0.9 },
  adjustGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', columnGap: 16 },
  sliderBlock: { width: '47%', paddingBottom: 9, marginBottom: 1 },
  sliderHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  sliderNameRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  sliderIcon: { width: 23, height: 23, borderRadius: 8, backgroundColor: '#202733', alignItems: 'center', justifyContent: 'center' },
  sliderLabel: { color: '#D6DBE4', fontSize: 10, fontWeight: '700' },
  sliderValueRow: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  sliderValue: { color: colors.text, fontSize: 10, fontWeight: '800', fontVariant: ['tabular-nums'] },
  resetText: { color: colors.subtle, fontSize: 7, fontWeight: '900', letterSpacing: 0.5 },
  sliderRange: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: -5 },
  rangeText: { color: colors.subtle, fontSize: 8 },
  rangeCenter: { height: 3, width: 3, borderRadius: 2, backgroundColor: '#5B6676' },
  filterThumb: { width: 61, height: 61, borderRadius: 18, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: 'transparent', overflow: 'hidden' },
  filterThumbActive: { borderColor: colors.accent, transform: [{ scale: 1.04 }] },
  filterShine: { position: 'absolute', height: 85, width: 19, top: -10, left: 9, backgroundColor: 'rgba(255,255,255,0.11)', transform: [{ rotate: '30deg' }] },
  filterName: { color: '#AEB7C4', fontSize: 10, fontWeight: '600' },
  filterSelected: { width: 17, height: 17, borderRadius: 9, backgroundColor: colors.accent, alignItems: 'center', justifyContent: 'center' },
  presetInfo: { backgroundColor: '#1B222D', borderRadius: 12, padding: 11, flexDirection: 'row', alignItems: 'center', gap: 9, marginTop: 13 },
  presetInfoText: { color: colors.muted, fontSize: 10, flex: 1 },
  ratioRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  ratioButton: { borderWidth: 1, borderColor: colors.line, paddingHorizontal: 14, paddingVertical: 10, borderRadius: 11, backgroundColor: colors.surface },
  ratioButtonActive: { backgroundColor: colors.accent, borderColor: colors.accent },
  ratioText: { color: '#DCE1E9', fontSize: 11, fontWeight: '800' },
  cropActions: { flexDirection: 'row', gap: 10, marginTop: 20 },
  cropAction: { flex: 1, backgroundColor: colors.surface2, borderWidth: 1, borderColor: colors.line, borderRadius: 13, padding: 13, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  cropActionText: { color: colors.text, fontSize: 10, fontWeight: '700' },
  transformGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  transformButton: { width: '48%', minHeight: 73, borderWidth: 1, borderColor: colors.line, backgroundColor: colors.surface, borderRadius: 14, alignItems: 'center', justifyContent: 'center', gap: 8 },
  transformButtonActive: { borderColor: '#617D3B', backgroundColor: '#1C2618' },
  transformText: { color: '#D6DBE4', fontSize: 10, fontWeight: '700' },
  bottomBar: { paddingHorizontal: 18, paddingTop: 12, paddingBottom: 14, backgroundColor: '#0B0D12', borderTopWidth: 1, borderTopColor: '#222A36', flexDirection: 'row', alignItems: 'center', gap: 12 },
  resetAllButton: { minWidth: 78, minHeight: 52, borderRadius: 15, borderWidth: 1, borderColor: colors.line, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 7 },
  resetAllText: { color: colors.muted, fontSize: 11, fontWeight: '700' },
  modalBackdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.65)', justifyContent: 'flex-end' },
  exportSheet: { backgroundColor: '#151B25', borderTopLeftRadius: 27, borderTopRightRadius: 27, borderWidth: 1, borderColor: '#303A49', paddingHorizontal: 21, paddingTop: 11, paddingBottom: 30 },
  sheetHandle: { width: 38, height: 4, borderRadius: 3, backgroundColor: '#4A5362', alignSelf: 'center', marginBottom: 19 },
  exportHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 19 },
  exportTitle: { color: colors.text, fontSize: 23, fontWeight: '900', marginTop: 5, letterSpacing: -0.5 },
  exportLabel: { color: colors.text, fontSize: 12, fontWeight: '800', marginBottom: 10 },
  resolutionGrid: { gap: 7 },
  resolutionOption: { minHeight: 39, borderWidth: 1, borderColor: colors.line, borderRadius: 11, paddingHorizontal: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: colors.surface },
  resolutionOptionActive: { borderColor: '#657F43', backgroundColor: '#202A1B' },
  resolutionText: { color: '#C0C7D2', fontSize: 11, fontWeight: '700' },
  exportRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 17 },
  segmentGroup: { flexDirection: 'row', backgroundColor: '#0E1219', borderRadius: 10, padding: 3 },
  segment: { paddingHorizontal: 17, paddingVertical: 7, borderRadius: 8 },
  segmentActive: { backgroundColor: colors.accent },
  segmentText: { color: colors.muted, fontSize: 10, fontWeight: '900' },
  qualityHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  qualityValue: { color: colors.accent, fontSize: 11, fontWeight: '900' },
  exportSummary: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: '#202A1B', borderRadius: 11, padding: 11, marginTop: 17 },
  exportSummaryText: { color: '#D0D8C5', fontSize: 10, fontWeight: '700' },
  exportFootnote: { color: colors.subtle, fontSize: 9, lineHeight: 14, textAlign: 'center', marginTop: 12 },
});
