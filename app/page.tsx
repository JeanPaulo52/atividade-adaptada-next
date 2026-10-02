"use client";

import React from 'react';
import FeedBiblioteca from './components/FeedBiblioteca'; 

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <main className="container mx-auto py-6 px-4">
        
        {/* 🎯 Conteúdo estático lido instantaneamente pelo Googlebot */}
        <header className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-slate-800 mb-2">
            Atividades Adaptadas e Recursos Pedagógicos
          </h1>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Explore nosso acervo completo de atividades para Educação Especial, Autismo, TDAH e desenvolvimento infantil.
          </p>
        </header>

        {/* 🚀 O seu componente estilo Pinterest carregando os cards */}
        <FeedBiblioteca />
        
      </main>
    </div>
  );
}