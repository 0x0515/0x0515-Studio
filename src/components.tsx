import React from 'react';
import { ActivityIndicator, Pressable, StyleProp, Text, TextStyle, View, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius } from './theme';

export function IconButton({
  name,
  onPress,
  size = 20,
  color = colors.text,
  background = colors.surface2,
  style,
}: {
  name: React.ComponentProps<typeof Ionicons>['name'];
  onPress: () => void;
  size?: number;
  color?: string;
  background?: string;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [{ width: 42, height: 42, borderRadius: 15, alignItems: 'center', justifyContent: 'center', backgroundColor: background, opacity: pressed ? 0.72 : 1 }, style]}>
      <Ionicons name={name} size={size} color={color} />
    </Pressable>
  );
}

export function PrimaryButton({
  title,
  onPress,
  icon,
  disabled = false,
  loading = false,
  style,
}: {
  title: string;
  onPress: () => void;
  icon?: React.ComponentProps<typeof Ionicons>['name'];
  disabled?: boolean;
  loading?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <Pressable disabled={disabled || loading} onPress={onPress} style={({ pressed }) => [{ minHeight: 54, paddingHorizontal: 18, borderRadius: 17, backgroundColor: disabled ? '#6A7750' : colors.accent, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 10, opacity: pressed ? 0.86 : 1 }, style]}>
      {loading ? <ActivityIndicator color={colors.bg} /> : icon ? <Ionicons name={icon} size={19} color={colors.bg} /> : null}
      <Text style={{ color: colors.bg, fontSize: 15, fontWeight: '800', letterSpacing: 0.1 }}>{title}</Text>
    </Pressable>
  );
}

export function Eyebrow({ children, style }: { children: React.ReactNode; style?: StyleProp<TextStyle> }) {
  return <Text style={[{ color: colors.muted, fontSize: 10, fontWeight: '800', letterSpacing: 1.5, textTransform: 'uppercase' }, style]}>{children}</Text>;
}

export function SectionHeading({ title, detail }: { title: string; detail?: string }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 14 }}>
      <Text style={{ color: colors.text, fontSize: 17, fontWeight: '800' }}>{title}</Text>
      {detail ? <Text style={{ color: colors.muted, fontSize: 11 }}>{detail}</Text> : null}
    </View>
  );
}

export function Surface({ children, style }: { children: React.ReactNode; style?: StyleProp<ViewStyle> }) {
  return <View style={[{ backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.line, borderRadius: radius.lg }, style]}>{children}</View>;
}
