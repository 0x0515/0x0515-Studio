import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius } from './theme';
import { Eyebrow, IconButton, PrimaryButton, SectionHeading, Surface } from './components';

export type HomeScreenProps = {
  onChoosePhoto: () => void;
  onBrowseFiles: () => void;
  onImportProject: () => void;
  onTakePhoto: () => void;
  busy?: boolean;
};

function ActionTile({
  icon,
  title,
  subtitle,
  onPress,
  accent = false,
}: {
  icon: React.ComponentProps<typeof Ionicons>['name'];
  title: string;
  subtitle: string;
  onPress: () => void;
  accent?: boolean;
}) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.actionTile, accent && styles.actionTileAccent, { opacity: pressed ? 0.82 : 1 }]}>
      <View style={[styles.tileIcon, accent && { backgroundColor: 'rgba(11,13,18,0.12)' }]}>
        <Ionicons name={icon} size={22} color={accent ? colors.bg : colors.accent} />
      </View>
      <View style={{ flex: 1, gap: 5 }}>
        <Text style={[styles.tileTitle, accent && { color: colors.bg }]}>{title}</Text>
        <Text style={[styles.tileSubtitle, accent && { color: '#34421E' }]}>{subtitle}</Text>
      </View>
      <Ionicons name="arrow-up-right" size={19} color={accent ? '#34421E' : colors.muted} />
    </Pressable>
  );
}

export default function HomeScreen({ onChoosePhoto, onBrowseFiles, onImportProject, onTakePhoto, busy }: HomeScreenProps) {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <View style={styles.topbar}>
        <View style={styles.brandRow}>
          <View style={styles.brandMark}><Ionicons name="aperture" size={22} color={colors.bg} /></View>
          <View>
            <Text style={styles.brandName}>515 <Text style={{ color: colors.accent }}>STUDIO</Text></Text>
            <Text style={styles.brandCaption}>CREATIVE IMAGE WORKSPACE</Text>
          </View>
        </View>
        <View style={styles.localBadge}><View style={styles.liveDot} /><Text style={styles.localBadgeText}>LOCAL MODE</Text></View>
      </View>

      <View style={styles.hero}>
        <Eyebrow>YOUR CREATIVE SPACE</Eyebrow>
        <Text style={styles.heroTitle}>Make every{ '\n' }pixel <Text style={{ color: colors.accent }}>count.</Text></Text>
        <Text style={styles.heroCopy}>A focused workspace for your images. Import, refine and export — all on your device.</Text>
        <View style={styles.heroMetaRow}>
          <View style={styles.metaItem}><Ionicons name="shield-checkmark-outline" size={14} color={colors.accent} /><Text style={styles.metaText}>Private by design</Text></View>
          <View style={styles.metaDivider} />
          <View style={styles.metaItem}><Ionicons name="cloud-offline-outline" size={14} color={colors.accent} /><Text style={styles.metaText}>Works offline</Text></View>
        </View>
      </View>

      <Surface style={styles.startCard}>
        <View style={styles.cardOrbOne} /><View style={styles.cardOrbTwo} />
        <View style={styles.startCardContent}>
          <View style={styles.startCardTop}><Eyebrow style={{ color: '#A4AEBD' }}>START A NEW CANVAS</Eyebrow><View style={styles.sparkle}><Ionicons name="sparkles" size={15} color={colors.accent} /></View></View>
          <Text style={styles.startTitle}>Ready when{ '\n' }inspiration hits.</Text>
          <Text style={styles.startCopy}>Choose a photo from your library to open the editor.</Text>
          <PrimaryButton title="Choose a photo" icon="image-outline" onPress={onChoosePhoto} loading={busy} style={{ alignSelf: 'flex-start', paddingHorizontal: 22, marginTop: 18 }} />
        </View>
        <View style={styles.abstractImage}>
          <View style={styles.abstractFrame}><View style={styles.abstractSun} /><View style={styles.abstractHillBack} /><View style={styles.abstractHillFront} /><View style={styles.abstractShine} /></View>
          <View style={styles.abstractSmallCard}><Ionicons name="image" size={16} color={colors.bg} /></View>
        </View>
      </Surface>

      <View style={{ marginTop: 28 }}>
        <SectionHeading title="Bring your work in" detail="PICK A SOURCE" />
        <View style={{ gap: 10 }}>
          <ActionTile icon="images-outline" title="Photo library" subtitle="Select an image from your camera roll" onPress={onChoosePhoto} />
          <ActionTile icon="folder-open-outline" title="Files & cloud drives" subtitle="Browse device files, iCloud Drive or connected providers" onPress={onBrowseFiles} />
          <ActionTile icon="layers-outline" title="Import a project" subtitle="Open a saved Luma project file" onPress={onImportProject} />
        </View>
        <Pressable onPress={onTakePhoto} style={({ pressed }) => [styles.cameraLink, { opacity: pressed ? 0.7 : 1 }]}>
          <Ionicons name="camera-outline" size={17} color={colors.accent} />
          <Text style={styles.cameraLinkText}>Or take a new photo</Text>
          <Ionicons name="arrow-forward" size={15} color={colors.muted} />
        </Pressable>
      </View>

      <View style={styles.footerNote}>
        <Ionicons name="lock-closed-outline" size={14} color={colors.subtle} />
        <Text style={styles.footerText}>Your images stay on your device. Nothing is uploaded.</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 36 },
  topbar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 30 },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 11 },
  brandMark: { width: 39, height: 39, backgroundColor: colors.accent, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  brandName: { color: colors.text, fontSize: 15, fontWeight: '900', letterSpacing: 1.2 },
  brandCaption: { color: colors.muted, fontSize: 8, letterSpacing: 1.2, marginTop: 3, fontWeight: '700' },
  localBadge: { borderWidth: 1, borderColor: '#35402B', backgroundColor: '#171E14', borderRadius: 99, paddingHorizontal: 10, paddingVertical: 7, flexDirection: 'row', alignItems: 'center', gap: 6 },
  liveDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.accent },
  localBadgeText: { color: colors.accent, fontSize: 9, fontWeight: '800', letterSpacing: 0.9 },
  hero: { marginBottom: 23 },
  heroTitle: { color: colors.text, fontSize: 43, lineHeight: 47, fontWeight: '900', letterSpacing: -1.8, marginTop: 12 },
  heroCopy: { color: colors.muted, fontSize: 14, lineHeight: 22, marginTop: 12, maxWidth: 315 },
  heroMetaRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 17 },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  metaText: { color: '#AEB7C4', fontSize: 11, fontWeight: '600' },
  metaDivider: { height: 13, width: 1, backgroundColor: colors.line },
  startCard: { minHeight: 258, overflow: 'hidden', backgroundColor: '#171D27', borderColor: '#303A4A' },
  startCardContent: { padding: 21, zIndex: 2, width: '72%' },
  startCardTop: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  sparkle: { height: 26, width: 26, borderRadius: 9, backgroundColor: '#293426', alignItems: 'center', justifyContent: 'center' },
  startTitle: { color: colors.text, fontSize: 27, lineHeight: 30, fontWeight: '900', letterSpacing: -0.8, marginTop: 17 },
  startCopy: { color: '#A5AFBF', fontSize: 12, lineHeight: 18, marginTop: 9, maxWidth: 220 },
  cardOrbOne: { position: 'absolute', width: 230, height: 230, borderRadius: 115, backgroundColor: '#202C27', right: -94, top: 12 },
  cardOrbTwo: { position: 'absolute', width: 170, height: 170, borderRadius: 85, borderWidth: 1, borderColor: '#384536', right: -57, top: 42 },
  abstractImage: { position: 'absolute', right: 14, bottom: 28, width: 112, height: 135, transform: [{ rotate: '8deg' }] },
  abstractFrame: { position: 'absolute', right: 0, bottom: 0, width: 92, height: 115, borderRadius: 16, overflow: 'hidden', backgroundColor: '#B9D8BB', borderWidth: 4, borderColor: '#E7EBDD' },
  abstractSun: { position: 'absolute', top: 18, right: 18, width: 22, height: 22, borderRadius: 11, backgroundColor: '#F3C47A' },
  abstractHillBack: { position: 'absolute', bottom: 22, left: -11, width: 90, height: 65, borderTopLeftRadius: 70, borderTopRightRadius: 40, transform: [{ rotate: '-23deg' }], backgroundColor: '#789B83' },
  abstractHillFront: { position: 'absolute', bottom: -18, right: -16, width: 104, height: 77, borderTopLeftRadius: 70, borderTopRightRadius: 50, transform: [{ rotate: '25deg' }], backgroundColor: '#315B4E' },
  abstractShine: { position: 'absolute', top: 0, left: 8, width: 1, height: 95, backgroundColor: 'rgba(255,255,255,0.4)', transform: [{ rotate: '8deg' }] },
  abstractSmallCard: { position: 'absolute', left: -3, top: 4, width: 34, height: 34, borderRadius: 11, backgroundColor: colors.accent, alignItems: 'center', justifyContent: 'center', borderWidth: 3, borderColor: '#171D27' },
  actionTile: { minHeight: 76, padding: 13, borderRadius: radius.md, borderWidth: 1, borderColor: colors.line, backgroundColor: colors.surface, flexDirection: 'row', alignItems: 'center', gap: 13 },
  actionTileAccent: { backgroundColor: colors.accent, borderColor: colors.accent },
  tileIcon: { width: 43, height: 43, borderRadius: 14, backgroundColor: '#242C35', alignItems: 'center', justifyContent: 'center' },
  tileTitle: { color: colors.text, fontSize: 14, fontWeight: '800' },
  tileSubtitle: { color: colors.muted, fontSize: 11, lineHeight: 15 },
  cameraLink: { flexDirection: 'row', alignItems: 'center', gap: 8, justifyContent: 'center', paddingVertical: 18 },
  cameraLinkText: { color: colors.text, fontSize: 12, fontWeight: '700' },
  footerNote: { borderTopWidth: 1, borderTopColor: '#202632', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 7, paddingTop: 18, marginTop: 4 },
  footerText: { color: colors.subtle, fontSize: 10 },
});
