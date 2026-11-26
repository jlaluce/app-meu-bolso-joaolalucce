import { useState } from 'react';
import {
    KeyboardAvoidingView,
    Platform,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

import { Redirect, useRouter } from 'expo-router';
import { signIn } from '../src/services/authService';
import { useAuth } from '../src/context/AuthContext';
import { notify } from '../src/utils/notify';

import AppButton from '../src/components/AppButton';
import AppInput from '../src/components/AppInput';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

//função do login
    async function handleLogin() {
        if (!email.trim() || !password.trim())
            return notify('Atenção', 'Informe seu email e senha.');
        try {
            setLoading(true);
            const { error } = await signIn(email.trim(), password);
            if (error) return notify('Erro no login', error.message);
            notify('Bem-vindo', 'Login realizado com sucesso.');
            router.replace('/(app)/home');
        } catch (error) {
            notify('Erro', error.message || 'Não foi possível entrar.');
        } finally {
            setLoading(false);
        }
    }

    const router = useRouter();
    const { session, loading: authLoading } = useAuth();
    if (authLoading) return null;
    if (session) return <Redirect href="/(app)/home" />;

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
            <View>
                <Text style={styles.title}>Meu bolso</Text>

                <Text style={styles.subtitle}>
                    Controle suas finanças.
                </Text>

                <AppInput
                    label="Email"
                    placeholder="seu@email.com"
                    autoCapitalize="none"
                    keyboardType="email-address"
                    value={email}
                    onChangeText={setEmail}
                />

                <AppInput
                    label="Senha"
                    secureTextEntry
                    placeholder="******"
                    value={password}
                    onChangeText={setPassword}
                />

                <AppButton
                    title="Entrar"
                    loading={loading}
                    onPress= {handleLogin}
                />

                <TouchableOpacity onPress={() => router.push('/register')}>
                    <Text style={styles.link}>
                        Criar nova conta
                    </Text>
                </TouchableOpacity>
            </View>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        padding: 24,
        backgroundColor: '#f8f9fa',
    },

    title: {
        fontSize: 34,
        fontWeight: '900',
        color: '#2f3640',
        textAlign: 'center',
    },

    subtitle: {
        color: '#7f8c8d',
        textAlign: 'center',
        marginBottom: 32,
    },

    link: {
        color: '#008f72',
        textAlign: 'center',
        marginTop: 20,
        fontWeight: '700',
    },
});
