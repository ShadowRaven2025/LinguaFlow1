'use client'

import Link from "next/link";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SearchDialog } from "@/components/search/search-dialog";
import { ThemeToggle } from "@/components/theme-toggle";
import { BookOpen, Brain, Trophy, Search, Sparkles, Target, Users, Zap, Globe, Star, ArrowRight, Play } from "lucide-react";

export default function HomePage() {
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setSearchOpen((open) => !open);
      }
    };
    document.addEventListener('keydown', down);
    return () => document.removeEventListener('keydown', down);
  }, []);

  return (
    <div className="min-h-screen relative" style={{ background: '#101922' }}>
      <div className="gradient-bg"></div>
      
      {/* Header */}
      <header className="relative z-10 glass-dark border-b border-white/10">
        <div className="container mx-auto px-4 py-6 flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-3">
            <div className="relative">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-xl">L</span>
              </div>
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-yellow-400 rounded-full animate-pulse"></div>
            </div>
            <div>
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                LinguaFlow
              </span>
              <div className="text-xs text-gray-500 dark:text-gray-400">Изучай с удовольствием</div>
            </div>
          </Link>
          <nav className="flex items-center space-x-4">
            <Button 
              variant="outline" 
              onClick={() => setSearchOpen(true)}
              className="hidden sm:flex items-center gap-2 glass hover:bg-white/10 text-white"
            >
              <Search className="w-4 h-4" />
              Поиск
              <kbd className="pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground opacity-100">
                <span className="text-xs">⌘</span>K
              </kbd>
            </Button>
            <ThemeToggle />
            <Link href="/lessons">
              <Button variant="ghost" className="text-white hover:bg-white/10">Уроки</Button>
            </Link>
            <Link href="/dashboard">
              <Button className="bg-primary hover:bg-primary/90">Дашборд</Button>
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <main className="relative z-10 container mx-auto px-4 py-16">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 px-4 py-2 rounded-full mb-6">
            <Sparkles className="w-4 h-4 text-yellow-500" />
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Новая эра изучения языков
            </span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            <div className="text-white">
              Изучайте языки
            </div>
            <div className="text-primary flex items-center justify-center gap-4">
              интерактивно
              <Zap className="w-16 h-16 text-yellow-500" />
            </div>
          </h1>
          
          <p className="text-xl text-white/80 mb-10 max-w-3xl mx-auto leading-relaxed">
            Революционная платформа для изучения английского и немецкого языков 
            с ИИ-помощником, геймификацией и персонализированным подходом
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link href="/lessons">
              <Button size="lg" className="text-lg px-8 py-4">
                <Play className="w-5 h-5 mr-2" />
                Начать изучение
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button variant="outline" size="lg" className="text-lg px-8 py-4">
                <Target className="w-5 h-5 mr-2" />
                Мой прогресс
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-md mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">50+</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Уроков</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600">1000+</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Упражнений</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">4</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Уровня</div>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          <Card className="group transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 glass-dark border border-white/10">
            <CardHeader>
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform">
                <BookOpen className="w-8 h-8 text-white" />
              </div>
              <CardTitle className="text-xl text-white">Интерактивные уроки</CardTitle>
              <CardDescription className="text-base leading-relaxed text-white/80">
                Изучайте язык через разнообразные упражнения: тесты, заполнение пропусков, сопоставление с мгновенной обратной связью
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex gap-2 flex-wrap">
                <Badge variant="secondary">Тесты</Badge>
                <Badge variant="secondary">Диалоги</Badge>
                <Badge variant="secondary">Теория</Badge>
              </div>
            </CardContent>
          </Card>

          <Card className="group transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 glass-dark border border-white/10">
            <CardHeader>
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform">
                <Brain className="w-8 h-8 text-white" />
              </div>
              <CardTitle className="text-xl text-white">ИИ-помощник</CardTitle>
              <CardDescription className="text-base leading-relaxed text-white/80">
                Персонализированное обучение с адаптивными алгоритмами и умной системой повторения материала
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex gap-2 flex-wrap">
                <Badge variant="secondary">Адаптация</Badge>
                <Badge variant="secondary">Анализ</Badge>
                <Badge variant="secondary">Рекомендации</Badge>
              </div>
            </CardContent>
          </Card>

          <Card className="group transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 glass-dark border border-white/10">
            <CardHeader>
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform">
                <Trophy className="w-8 h-8 text-white" />
              </div>
              <CardTitle className="text-xl text-white">Геймификация</CardTitle>
              <CardDescription className="text-base leading-relaxed text-white/80">
                Получайте очки опыта, достижения, участвуйте в челленджах и соревнуйтесь с друзьями
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex gap-2 flex-wrap">
                <Badge variant="secondary">XP</Badge>
                <Badge variant="secondary">Достижения</Badge>
                <Badge variant="secondary">Рейтинг</Badge>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Languages */}
        <div className="text-center mb-20">
          <h2 className="text-4xl font-bold mb-4 text-white">
            Доступные языки
          </h2>
          <p className="text-white/80 mb-12 text-lg">
            Выберите язык и начните свое путешествие в мир знаний
          </p>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Link href="/lessons/english/a1" className="block">
              <Card className="group transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 glass-dark border border-white/10 cursor-pointer">
                <CardHeader className="text-center">
                  <div className="text-6xl mb-4 group-hover:scale-110 transition-transform">🇬🇧</div>
                  <CardTitle className="text-2xl text-white">Английский язык</CardTitle>
                  <CardDescription className="text-base text-white/80">
                    От начального до продвинутого уровня
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex justify-between items-center mb-4">
                    <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">A1-B2</Badge>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                      <span className="text-sm font-medium">4.9</span>
                    </div>
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    40+ уроков • 800+ упражнений
                  </div>
                </CardContent>
              </Card>
            </Link>

            <Link href="/lessons/german/a1" className="block">
              <Card className="group transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 glass-dark border border-white/10 cursor-pointer">
                <CardHeader className="text-center">
                  <div className="text-6xl mb-4 group-hover:scale-110 transition-transform">🇩🇪</div>
                  <CardTitle className="text-2xl text-white">Немецкий язык</CardTitle>
                  <CardDescription className="text-base text-white/80">
                    Систематическое изучение грамматики и лексики
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex justify-between items-center mb-4">
                    <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">A1-B2</Badge>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                      <span className="text-sm font-medium">4.8</span>
                    </div>
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    25+ уроков • 500+ упражнений
                  </div>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>

        {/* CTA Section */}
        <Card className="text-center bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0 shadow-2xl">
          <CardContent className="p-12">
            <Globe className="w-16 h-16 mx-auto mb-6" />
            <h3 className="text-3xl font-bold mb-4">
              Готовы начать свое языковое путешествие?
            </h3>
            <p className="text-xl mb-8 opacity-90">
              Присоединяйтесь к тысячам студентов, которые уже изучают языки с LinguaFlow
            </p>
            <Link href="/lessons">
              <Button size="lg" variant="secondary" className="text-lg px-8 py-4">
                <Users className="w-5 h-5 mr-2" />
                Начать бесплатно
              </Button>
            </Link>
          </CardContent>
        </Card>
      </main>

      {/* Footer */}
      <footer className="relative z-10 container mx-auto px-4 py-12 mt-20 border-t border-gray-200 dark:border-gray-700">
        <div className="text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold">L</span>
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              LinguaFlow
            </span>
          </div>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Изучайте языки с удовольствием и достигайте новых высот
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            &copy; 2024 LinguaFlow. Все права защищены.
          </p>
        </div>
      </footer>

      {/* Search Dialog */}
      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
    </div>
  );
}
