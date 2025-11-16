'use client';

import { useState, useEffect } from 'react';
import TopNav from '@/components/custom/TopNav';
import BottomNav from '@/components/custom/BottomNav';
import { User, Mail, Lock, Calendar, Ruler, Weight, Target, Activity, Crown, ChevronRight, LogOut, Bell, Shield, HelpCircle, X, Save, LogIn, UserPlus } from 'lucide-react';

export default function PerfilPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  
  // Estados para registro
  const [registerName, setRegisterName] = useState('');
  const [registerEmail, setRegisterEmail] = useState('');
  const [registerPassword, setRegisterPassword] = useState('');
  const [registerConfirmPassword, setRegisterConfirmPassword] = useState('');
  const [registerAge, setRegisterAge] = useState('');
  const [registerHeight, setRegisterHeight] = useState('');
  const [registerWeight, setRegisterWeight] = useState('');
  const [registerGoal, setRegisterGoal] = useState('Emagrecimento');
  const [registerActivityLevel, setRegisterActivityLevel] = useState('Moderado');
  const [registerError, setRegisterError] = useState('');

  const [isPremium, setIsPremium] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const [userData, setUserData] = useState({
    name: 'Usuário',
    email: 'usuario@email.com',
    age: 25,
    height: 170,
    weight: 70,
    goal: 'Emagrecimento',
    activityLevel: 'Moderado',
    memberSince: 'Janeiro 2024',
    plan: 'Gratuito'
  });

  const [editData, setEditData] = useState({ ...userData });

  // Verificar se usuário está logado ao carregar
  useEffect(() => {
    const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const savedUserData = localStorage.getItem('userData');
    const savedPlan = localStorage.getItem('selectedPlan');
    
    setIsLoggedIn(loggedIn);
    
    if (loggedIn && savedUserData) {
      try {
        const parsedData = JSON.parse(savedUserData);
        setUserData(parsedData);
        setEditData(parsedData);
      } catch (error) {
        console.error('Erro ao carregar dados do usuário:', error);
        // Se houver erro, fazer logout
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('userData');
        setIsLoggedIn(false);
      }
    }

    if (savedPlan) {
      setUserData(prev => ({ ...prev, plan: savedPlan }));
      setIsPremium(savedPlan !== 'Gratuito');
    }
  }, []);

  const handleLogin = () => {
    setLoginError('');

    if (!loginEmail || !loginPassword) {
      setLoginError('Por favor, preencha todos os campos.');
      return;
    }

    // Validar formato de e-mail
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(loginEmail)) {
      setLoginError('Por favor, insira um e-mail válido.');
      return;
    }

    try {
      // Verificar se usuário existe no localStorage
      const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
      const user = registeredUsers.find((u: any) => 
        u.email.toLowerCase() === loginEmail.toLowerCase() && 
        u.password === loginPassword
      );

      if (user) {
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('userData', JSON.stringify(user));
        setUserData(user);
        setIsLoggedIn(true);
        setShowLoginModal(false);
        setLoginEmail('');
        setLoginPassword('');
        setLoginError('');
      } else {
        setLoginError('E-mail ou senha incorretos. Verifique suas credenciais ou crie uma conta.');
      }
    } catch (error) {
      console.error('Erro ao fazer login:', error);
      setLoginError('Erro ao fazer login. Tente novamente.');
    }
  };

  const handleRegister = () => {
    setRegisterError('');

    // Validações
    if (!registerName || !registerEmail || !registerPassword || !registerConfirmPassword) {
      setRegisterError('Por favor, preencha todos os campos obrigatórios.');
      return;
    }

    if (registerName.trim().length < 3) {
      setRegisterError('O nome deve ter no mínimo 3 caracteres.');
      return;
    }

    if (registerPassword.length < 6) {
      setRegisterError('A senha deve ter no mínimo 6 caracteres.');
      return;
    }

    if (registerPassword !== registerConfirmPassword) {
      setRegisterError('As senhas não coincidem. Por favor, verifique.');
      return;
    }

    // Validar e-mail
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(registerEmail)) {
      setRegisterError('Por favor, insira um e-mail válido.');
      return;
    }

    try {
      // Verificar se e-mail já existe
      const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
      const emailExists = registeredUsers.some((u: any) => 
        u.email.toLowerCase() === registerEmail.toLowerCase()
      );

      if (emailExists) {
        setRegisterError('Este e-mail já está cadastrado. Por favor, faça login ou use outro e-mail.');
        return;
      }

      // Criar novo usuário
      const newUser = {
        name: registerName.trim(),
        email: registerEmail.toLowerCase().trim(),
        password: registerPassword,
        age: registerAge ? parseInt(registerAge) : 25,
        height: registerHeight ? parseInt(registerHeight) : 170,
        weight: registerWeight ? parseFloat(registerWeight) : 70,
        goal: registerGoal,
        activityLevel: registerActivityLevel,
        memberSince: new Date().toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' }),
        plan: 'Gratuito'
      };

      // Salvar usuário
      registeredUsers.push(newUser);
      localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers));

      // Fazer login automático
      localStorage.setItem('isLoggedIn', 'true');
      localStorage.setItem('userData', JSON.stringify(newUser));
      setUserData(newUser);
      setIsLoggedIn(true);
      setShowRegisterModal(false);

      // Limpar campos
      setRegisterName('');
      setRegisterEmail('');
      setRegisterPassword('');
      setRegisterConfirmPassword('');
      setRegisterAge('');
      setRegisterHeight('');
      setRegisterWeight('');
      setRegisterError('');
    } catch (error) {
      console.error('Erro ao criar conta:', error);
      setRegisterError('Erro ao criar conta. Tente novamente.');
    }
  };

  const handleSaveEdit = () => {
    try {
      setUserData(editData);
      
      // Atualizar no localStorage
      localStorage.setItem('userData', JSON.stringify(editData));
      
      // Atualizar na lista de usuários registrados
      const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
      const updatedUsers = registeredUsers.map((u: any) => 
        u.email === editData.email ? editData : u
      );
      localStorage.setItem('registeredUsers', JSON.stringify(updatedUsers));
      
      setShowEditModal(false);
      alert('Dados atualizados com sucesso! ✅');
    } catch (error) {
      console.error('Erro ao salvar dados:', error);
      alert('Erro ao salvar dados. Tente novamente.');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userData');
    setIsLoggedIn(false);
    setShowLogoutConfirm(false);
  };

  const handlePremium = () => {
    alert('Redirecionando para página de assinatura Premium...');
  };

  const handleNotifications = () => {
    alert('Configurações de notificações em desenvolvimento...');
  };

  const handlePrivacy = () => {
    alert('Configurações de privacidade em desenvolvimento...');
  };

  const handleHelp = () => {
    alert('Central de ajuda em desenvolvimento...');
  };

  const handleContact = () => {
    alert('Abrindo formulário de contato...');
  };

  const handleTerms = () => {
    alert('Visualizando termos e política...');
  };

  // Tela de Login/Registro
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl max-w-md w-full p-8 shadow-2xl">
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <User className="w-10 h-10 text-emerald-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Bem-vindo!</h2>
            <p className="text-gray-600">Entre ou crie sua conta</p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">E-mail</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  value={loginEmail}
                  onChange={(e) => {
                    setLoginEmail(e.target.value);
                    setLoginError('');
                  }}
                  onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
                  placeholder="seu@email.com"
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Senha</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="password"
                  value={loginPassword}
                  onChange={(e) => {
                    setLoginPassword(e.target.value);
                    setLoginError('');
                  }}
                  onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              </div>
            </div>

            {loginError && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">
                {loginError}
              </div>
            )}

            <button
              onClick={handleLogin}
              className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 text-white py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
            >
              <LogIn className="w-5 h-5" />
              Entrar
            </button>

            <div className="text-center">
              <button className="text-sm text-emerald-600 font-semibold hover:underline">
                Esqueceu a senha?
              </button>
            </div>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">Não tem conta?</span>
              </div>
            </div>

            <button
              onClick={() => {
                setShowRegisterModal(true);
                setLoginError('');
              }}
              className="w-full bg-gray-100 text-gray-700 py-4 rounded-xl font-semibold hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"
            >
              <UserPlus className="w-5 h-5" />
              Criar Conta
            </button>
          </div>
        </div>

        {/* Modal de Registro */}
        {showRegisterModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl max-w-md w-full p-6 max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-900">Criar Conta</h3>
                <button 
                  onClick={() => {
                    setShowRegisterModal(false);
                    setRegisterError('');
                  }}
                  className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
                >
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Nome Completo *</label>
                  <input
                    type="text"
                    value={registerName}
                    onChange={(e) => {
                      setRegisterName(e.target.value);
                      setRegisterError('');
                    }}
                    placeholder="Seu nome"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">E-mail *</label>
                  <input
                    type="email"
                    value={registerEmail}
                    onChange={(e) => {
                      setRegisterEmail(e.target.value);
                      setRegisterError('');
                    }}
                    placeholder="seu@email.com"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Senha * (mín. 6 caracteres)</label>
                  <input
                    type="password"
                    value={registerPassword}
                    onChange={(e) => {
                      setRegisterPassword(e.target.value);
                      setRegisterError('');
                    }}
                    placeholder="••••••••"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Confirmar Senha *</label>
                  <input
                    type="password"
                    value={registerConfirmPassword}
                    onChange={(e) => {
                      setRegisterConfirmPassword(e.target.value);
                      setRegisterError('');
                    }}
                    placeholder="••••••••"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  />
                </div>

                <div className="border-t pt-4 mt-4">
                  <p className="text-sm font-medium text-gray-700 mb-3">Informações Pessoais (opcional)</p>
                  
                  <div className="grid grid-cols-3 gap-3 mb-3">
                    <div>
                      <label className="block text-xs text-gray-600 mb-1">Idade</label>
                      <input
                        type="number"
                        value={registerAge}
                        onChange={(e) => setRegisterAge(e.target.value)}
                        placeholder="25"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-600 mb-1">Altura (cm)</label>
                      <input
                        type="number"
                        value={registerHeight}
                        onChange={(e) => setRegisterHeight(e.target.value)}
                        placeholder="170"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-600 mb-1">Peso (kg)</label>
                      <input
                        type="number"
                        step="0.1"
                        value={registerWeight}
                        onChange={(e) => setRegisterWeight(e.target.value)}
                        placeholder="70"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div className="mb-3">
                    <label className="block text-xs text-gray-600 mb-1">Objetivo</label>
                    <select
                      value={registerGoal}
                      onChange={(e) => setRegisterGoal(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                    >
                      <option>Emagrecimento</option>
                      <option>Ganho de Massa</option>
                      <option>Manutenção</option>
                      <option>Definição</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs text-gray-600 mb-1">Nível de Atividade</label>
                    <select
                      value={registerActivityLevel}
                      onChange={(e) => setRegisterActivityLevel(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                    >
                      <option>Sedentário</option>
                      <option>Leve</option>
                      <option>Moderado</option>
                      <option>Intenso</option>
                      <option>Muito Intenso</option>
                    </select>
                  </div>
                </div>

                {registerError && (
                  <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">
                    {registerError}
                  </div>
                )}
              </div>

              <div className="flex gap-3 mt-6">
                <button 
                  onClick={() => {
                    setShowRegisterModal(false);
                    setRegisterError('');
                  }}
                  className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-200 transition-colors"
                >
                  Cancelar
                </button>
                <button 
                  onClick={handleRegister}
                  className="flex-1 bg-emerald-600 text-white py-3 rounded-xl font-semibold hover:bg-emerald-700 transition-colors flex items-center justify-center gap-2"
                >
                  <UserPlus className="w-5 h-5" />
                  Criar Conta
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <TopNav />
      
      <main className="pt-20 px-4 max-w-lg mx-auto">
        {/* Header do Perfil */}
        <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl p-6 mb-6 text-white shadow-lg">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
              <User className="w-10 h-10 text-white" />
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold">{userData.name}</h2>
              <p className="text-sm opacity-90">{userData.email}</p>
              <p className="text-xs opacity-75 mt-1">Membro desde {userData.memberSince}</p>
            </div>
          </div>

          {/* Badge do Plano */}
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 mb-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Plano Atual:</span>
              <span className="text-lg font-bold">{userData.plan}</span>
            </div>
          </div>

          {!isPremium && (
            <button 
              onClick={handlePremium}
              className="w-full bg-gradient-to-r from-amber-400 to-orange-500 text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 hover:shadow-lg transition-all"
            >
              <Crown className="w-5 h-5" />
              Tornar-se Premium
            </button>
          )}
        </div>

        {/* Dados Pessoais */}
        <div className="bg-white rounded-2xl p-5 mb-4 shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Dados Pessoais</h3>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-gray-400" />
                <span className="text-gray-700">Idade</span>
              </div>
              <span className="font-semibold text-gray-900">{userData.age} anos</span>
            </div>

            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <Ruler className="w-5 h-5 text-gray-400" />
                <span className="text-gray-700">Altura</span>
              </div>
              <span className="font-semibold text-gray-900">{userData.height} cm</span>
            </div>

            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <Weight className="w-5 h-5 text-gray-400" />
                <span className="text-gray-700">Peso Atual</span>
              </div>
              <span className="font-semibold text-gray-900">{userData.weight} kg</span>
            </div>

            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <Target className="w-5 h-5 text-gray-400" />
                <span className="text-gray-700">Objetivo</span>
              </div>
              <span className="font-semibold text-gray-900">{userData.goal}</span>
            </div>

            <div className="flex items-center justify-between py-3">
              <div className="flex items-center gap-3">
                <Activity className="w-5 h-5 text-gray-400" />
                <span className="text-gray-700">Nível de Atividade</span>
              </div>
              <span className="font-semibold text-gray-900">{userData.activityLevel}</span>
            </div>
          </div>

          <button 
            onClick={() => {
              setEditData({ ...userData });
              setShowEditModal(true);
            }}
            className="w-full mt-4 py-3 bg-gray-50 text-gray-700 rounded-xl font-semibold hover:bg-gray-100 transition-colors"
          >
            Editar Dados
          </button>
        </div>

        {/* Configurações */}
        <div className="bg-white rounded-2xl p-5 mb-4 shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Configurações</h3>
          
          <div className="space-y-1">
            <button 
              onClick={handleNotifications}
              className="w-full flex items-center justify-between py-3 hover:bg-gray-50 rounded-lg px-2 transition-colors"
            >
              <div className="flex items-center gap-3">
                <Bell className="w-5 h-5 text-gray-400" />
                <span className="text-gray-700">Notificações</span>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>

            <button 
              onClick={handlePrivacy}
              className="w-full flex items-center justify-between py-3 hover:bg-gray-50 rounded-lg px-2 transition-colors"
            >
              <div className="flex items-center gap-3">
                <Lock className="w-5 h-5 text-gray-400" />
                <span className="text-gray-700">Privacidade e Segurança</span>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>

            <button 
              onClick={handlePremium}
              className="w-full flex items-center justify-between py-3 hover:bg-gray-50 rounded-lg px-2 transition-colors"
            >
              <div className="flex items-center gap-3">
                <Crown className="w-5 h-5 text-gray-400" />
                <span className="text-gray-700">Assinatura Premium</span>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>
          </div>
        </div>

        {/* Suporte */}
        <div className="bg-white rounded-2xl p-5 mb-4 shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Suporte</h3>
          
          <div className="space-y-1">
            <button 
              onClick={handleHelp}
              className="w-full flex items-center justify-between py-3 hover:bg-gray-50 rounded-lg px-2 transition-colors"
            >
              <div className="flex items-center gap-3">
                <HelpCircle className="w-5 h-5 text-gray-400" />
                <span className="text-gray-700">Central de Ajuda</span>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>

            <button 
              onClick={handleContact}
              className="w-full flex items-center justify-between py-3 hover:bg-gray-50 rounded-lg px-2 transition-colors"
            >
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-gray-400" />
                <span className="text-gray-700">Fale Conosco</span>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>

            <button 
              onClick={handleTerms}
              className="w-full flex items-center justify-between py-3 hover:bg-gray-50 rounded-lg px-2 transition-colors"
            >
              <div className="flex items-center gap-3">
                <Shield className="w-5 h-5 text-gray-400" />
                <span className="text-gray-700">Termos e Política</span>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>
          </div>
        </div>

        {/* Botão Sair */}
        <button 
          onClick={() => setShowLogoutConfirm(true)}
          className="w-full bg-red-50 text-red-600 py-4 rounded-2xl font-semibold flex items-center justify-center gap-2 hover:bg-red-100 transition-colors mb-6"
        >
          <LogOut className="w-5 h-5" />
          Sair da Conta
        </button>

        {/* Versão */}
        <div className="text-center text-sm text-gray-400 mb-6">
          NutriFit BR v1.0.0
        </div>
      </main>

      {/* Modal de Edição */}
      {showEditModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-900">Editar Dados</h3>
              <button 
                onClick={() => setShowEditModal(false)}
                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Nome</label>
                <input
                  type="text"
                  value={editData.name}
                  onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Idade</label>
                <input
                  type="number"
                  value={editData.age}
                  onChange={(e) => setEditData({ ...editData, age: parseInt(e.target.value) })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Altura (cm)</label>
                <input
                  type="number"
                  value={editData.height}
                  onChange={(e) => setEditData({ ...editData, height: parseInt(e.target.value) })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Peso (kg)</label>
                <input
                  type="number"
                  step="0.1"
                  value={editData.weight}
                  onChange={(e) => setEditData({ ...editData, weight: parseFloat(e.target.value) })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Objetivo</label>
                <select
                  value={editData.goal}
                  onChange={(e) => setEditData({ ...editData, goal: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                >
                  <option>Emagrecimento</option>
                  <option>Ganho de Massa</option>
                  <option>Manutenção</option>
                  <option>Definição</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Nível de Atividade</label>
                <select
                  value={editData.activityLevel}
                  onChange={(e) => setEditData({ ...editData, activityLevel: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                >
                  <option>Sedentário</option>
                  <option>Leve</option>
                  <option>Moderado</option>
                  <option>Intenso</option>
                  <option>Muito Intenso</option>
                </select>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button 
                onClick={() => setShowEditModal(false)}
                className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-200 transition-colors"
              >
                Cancelar
              </button>
              <button 
                onClick={handleSaveEdit}
                className="flex-1 bg-emerald-600 text-white py-3 rounded-xl font-semibold hover:bg-emerald-700 transition-colors flex items-center justify-center gap-2"
              >
                <Save className="w-5 h-5" />
                Salvar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal de Confirmação de Logout */}
      {showLogoutConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-3">Sair da Conta?</h3>
            <p className="text-gray-600 mb-6">
              Tem certeza que deseja sair? Você precisará fazer login novamente para acessar sua conta.
            </p>

            <div className="flex gap-3">
              <button 
                onClick={() => setShowLogoutConfirm(false)}
                className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-200 transition-colors"
              >
                Cancelar
              </button>
              <button 
                onClick={handleLogout}
                className="flex-1 bg-red-600 text-white py-3 rounded-xl font-semibold hover:bg-red-700 transition-colors"
              >
                Sair
              </button>
            </div>
          </div>
        </div>
      )}

      <BottomNav />
    </div>
  );
}
