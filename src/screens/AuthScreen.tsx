import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import Button from '../components/Button';
import { Field, Row, Screen } from '../components/UI';
import { Role } from '../data/types';
import { useStore } from '../store/useStore';
import { colors, radius, shadow, spacing, type } from '../theme/theme';
import { RootScreenProps } from '../navigation/types';

export default function AuthScreen({ route }: RootScreenProps<'Auth'>) {
  const [mode, setMode] = useState<'login' | 'signup'>(route.params?.mode ?? 'signup');
  const [role, setRole] = useState<Role>('customer');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const signIn = useStore((s) => s.signIn);

  const submit = (provider?: 'google' | 'apple') => {
    setLoading(true);
    // Simulated auth — swap for your real auth provider (Firebase, Supabase, etc.)
    setTimeout(() => {
      const finalName =
        name.trim() ||
        (provider === 'google' ? 'Alex' : provider === 'apple' ? 'Alex' : role === 'washer' ? 'Sam' : 'Alex');
      const finalEmail = email.trim() || `${finalName.toLowerCase()}@example.com`;
      signIn(finalName, finalEmail, role);
    }, 700);
  };

  const isSignup = mode === 'signup';
  const canSubmit = isSignup
    ? name.trim().length > 1 && email.includes('@') && password.length >= 6
    : email.includes('@') && password.length >= 6;

  return (
    <Screen edges={['top', 'bottom']}>
      <View style={{ alignItems: 'center', marginTop: spacing(4) }}>
        <Image source={require('../../assets/logo.png')} style={styles.logo} />
        <Text style={[type.h1, { marginTop: spacing(4) }]}>
          {isSignup ? 'Create your account' : 'Welcome back'}
        </Text>
        <Text style={[type.body, { marginTop: spacing(1) }]}>
          {isSignup ? 'Fresh laundry is minutes away.' : 'Let’s get you back to fresh.'}
        </Text>
      </View>

      {/* Role selector */}
      <View style={[styles.roleWrap, shadow.subtle]}>
        {(['customer', 'washer'] as Role[]).map((r) => (
          <Pressable
            key={r}
            onPress={() => setRole(r)}
            style={[styles.roleTab, role === r && styles.roleTabActive]}
          >
            <Ionicons
              name={r === 'customer' ? 'basket-outline' : 'car-outline'}
              size={17}
              color={role === r ? colors.white : colors.inkSoft}
            />
            <Text style={[type.smallStrong, { color: role === r ? colors.white : colors.inkSoft }]}>
              {r === 'customer' ? 'I need laundry done' : 'I’m a washer'}
            </Text>
          </Pressable>
        ))}
      </View>

      <View style={{ marginTop: spacing(6) }}>
        {isSignup && (
          <Field label="Full name" icon="person-outline" placeholder="Alex Johnson" value={name} onChangeText={setName} />
        )}
        <Field
          label="Email"
          icon="mail-outline"
          placeholder="you@email.com"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />
        <Field
          label="Password"
          icon="lock-closed-outline"
          placeholder={isSignup ? 'At least 6 characters' : '••••••••'}
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />
      </View>

      <Button
        title={isSignup ? 'Create account' : 'Log in'}
        loading={loading}
        disabled={!canSubmit}
        onPress={() => submit()}
      />

      <Row style={{ marginVertical: spacing(5) }}>
        <View style={styles.divider} />
        <Text style={[type.small, { marginHorizontal: 12 }]}>or continue with</Text>
        <View style={styles.divider} />
      </Row>

      <Row gap={12}>
        <Pressable style={[styles.oauthBtn, shadow.subtle]} onPress={() => submit('apple')}>
          <Ionicons name="logo-apple" size={22} color={colors.ink} />
          <Text style={type.bodyStrong}>Apple</Text>
        </Pressable>
        <Pressable style={[styles.oauthBtn, shadow.subtle]} onPress={() => submit('google')}>
          <Ionicons name="logo-google" size={20} color={colors.ink} />
          <Text style={type.bodyStrong}>Google</Text>
        </Pressable>
      </Row>

      <Pressable onPress={() => setMode(isSignup ? 'login' : 'signup')} style={{ marginTop: spacing(6) }}>
        <Text style={[type.body, { textAlign: 'center' }]}>
          {isSignup ? 'Already have an account? ' : 'New to Go Laundry? '}
          <Text style={{ color: colors.blue, fontWeight: '700' }}>
            {isSignup ? 'Log in' : 'Sign up'}
          </Text>
        </Text>
      </Pressable>
    </Screen>
  );
}

const styles = StyleSheet.create({
  logo: { width: 130, height: 112, resizeMode: 'contain' },
  roleWrap: {
    flexDirection: 'row',
    backgroundColor: colors.bgSubtle,
    borderRadius: radius.pill,
    padding: 5,
    marginTop: spacing(6),
  },
  roleTab: {
    flex: 1,
    flexDirection: 'row',
    gap: 6,
    borderRadius: radius.pill,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  roleTabActive: { backgroundColor: colors.blue },
  divider: { flex: 1, height: 1, backgroundColor: colors.line },
  oauthBtn: {
    flex: 1,
    flexDirection: 'row',
    gap: 8,
    minHeight: 54,
    borderRadius: radius.md,
    borderWidth: 1.5,
    borderColor: colors.line,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
