// ============================================================================
// ARQUIVO: app/(app)/_layout.js  (layout das telas PROTEGIDAS)
// ----------------------------------------------------------------------------
// Tudo que está dentro da pasta "(app)" só deve ser acessado por quem está
// logado. Este arquivo funciona como um "segurança na porta": confere se existe
// sessão (login ativo) e redireciona quem não deveria estar aqui.
// ============================================================================

import { Redirect, Stack } from 'expo-router';
import { useAuth } from '../../src/context/AuthContext';

export default function AppLayout(){
  const {session,loading}=useAuth();
  if(loading)return null;
  if(!session)return <Redirect href="/"/>;

  // Cadastra as telas desta pasta na pilha de navegação.
  return <Stack>
    {/* home: sem barra de título (ela tem o próprio cabeçalho) */}
    <Stack.Screen name="home" options={{headerShown:false}}/>
    <Stack.Screen name="add-transaction" options={{title:'Nova transação'}}/>
    <Stack.Screen name="edit-transaction" options={{title:'Editar transação'}}/>
    <Stack.Screen name="profile" options={{title:'Meu perfil'}}/>
  </Stack>;
}
