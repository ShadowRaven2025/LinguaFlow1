'use client'

import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ThemeToggle } from '@/components/theme-toggle'
import { BookOpen, Play, Clock, Star, ArrowLeft, CheckCircle, Lock, Trophy, Users, MessageCircle, PenTool, Globe, Target, Zap, Newspaper, Lightbulb } from 'lucide-react'

const courseModules = [
  {
    id: 'politics-society',
    title: 'Politik und Gesellschaft',
    description: 'Политика и общество',
    subtitle: 'Сложные политические и общественные темы на немецком языке',
    icon: Globe,
    color: 'from-red-500 to-red-600',
    bgColor: 'from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20',
    status: 'Скоро доступно',
    lessons: 12
  },
  {
    id: 'media-technology',
    title: 'Medien und Technologie',
    description: 'Медиа и технологии',
    subtitle: 'Современные медиа, технологии и их влияние на общество',
    icon: Newspaper,
    color: 'from-blue-500 to-blue-600',
    bgColor: 'from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20',
    status: 'Скоро доступно',
    lessons: 10
  },
  {
    id: 'culture-arts',
    title: 'Kultur und Kunst',
    description: 'Культура и искусство',
    subtitle: 'Культурные явления, искусство и литература немецкоязычных стран',
    icon: Users,
    color: 'from-purple-500 to-purple-600',
    bgColor: 'from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20',
    status: 'Скоро доступно',
    lessons: 11
  },
  {
    id: 'science-environment',
    title: 'Wissenschaft und Umwelt',
    description: 'Наука и экология',
    subtitle: 'Научные разработки и экологические вопросы',
    icon: Lightbulb,
    color: 'from-green-500 to-green-600',
    bgColor: 'from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20',
    status: 'Скоро доступно',
    lessons: 9
  }
]

const courseFeatures = [
  'Сложная немецкая грамматика',
  'Профессиональная лексика',
  'Академическое письмо на немецком',
  'Понимание диалектов и акцентов',
  'Культурные особенности DACH-региона',
  'Деловая коммуникация',
  'Научная терминология',
  'Критический анализ текстов'
]

const learningOutcomes = [
  'Свободное чтение сложных текстов',
  'Участие в профессиональных дискуссиях',
  'Написание научных работ',
  'Понимание новостей и документальных фильмов',
  'Ведение переговоров на немецком',
  'Презентация сложных идей'
]

export default function GermanB2Page() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-red-900 to-yellow-900 text-white">
      {/* Header */}
      <header className="bg-slate-800/50 backdrop-blur-sm border-b border-slate-700/50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/lessons" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-red-600 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-lg">L</span>
              </div>
              <span className="text-2xl font-bold">LinguaFlow</span>
            </Link>
            <div className="flex items-center space-x-4">
              <ThemeToggle />
              <Link href="/lessons">
                <Button variant="outline" className="border-slate-600 hover:bg-slate-700">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Zurück zu den Lektionen
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Course Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="text-4xl">🇩🇪</div>
            <Badge className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 text-sm">
              Fortgeschrittenes Deutsch
            </Badge>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Deutsch B2 (Obere Mittelstufe)
          </h1>
          
          <p className="text-xl text-white/80 mb-8 max-w-3xl mx-auto leading-relaxed">
            Продвинутый уровень немецкого языка для профессионального использования. 
            Изучайте сложные темы и развивайте навыки критического мышления на немецком языке.
          </p>
        </div>

        {/* Course Modules Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {courseModules.map((module) => {
            const IconComponent = module.icon
            return (
              <Card 
                key={module.id} 
                className={`group transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 bg-gradient-to-br ${module.bgColor} border-0 shadow-lg backdrop-blur-sm bg-slate-800/30 border border-slate-700/50`}
              >
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg bg-gradient-to-br ${module.color} group-hover:scale-110 transition-transform`}>
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    <Badge variant="outline" className="text-xs border-slate-600 text-white/80">
                      {module.lessons} Lektionen
                    </Badge>
                  </div>
                  
                  <CardTitle className="text-2xl mb-2 group-hover:text-red-400 transition-colors">
                    {module.title}
                  </CardTitle>
                  
                  <p className="text-lg font-medium text-white/80 mb-2">
                    {module.description}
                  </p>
                  
                  <p className="text-sm text-white/60 mb-4">
                    {module.subtitle}
                  </p>
                </CardHeader>
                
                <CardContent>
                  <div className="flex items-center justify-between mb-4">
                    <Badge className="bg-slate-700 text-white/80 hover:bg-slate-600">
                      {module.status}
                    </Badge>
                  </div>
                  
                  <Link href={`/lessons/german/b2/${module.id}`}>
                    <Button 
                      className={`w-full bg-gradient-to-r ${module.color} hover:opacity-90 transition-opacity`}
                      disabled
                    >
                      <Play className="w-4 h-4 mr-2" />
                      Modul starten
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Course Information */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* What you'll learn */}
          <Card className="bg-slate-800/30 backdrop-blur-sm border border-slate-700/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl">
                <Target className="w-6 h-6 text-red-400" />
                Was Sie lernen werden:
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {courseFeatures.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                    <span className="text-white/80">{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Learning outcomes */}
          <Card className="bg-slate-800/30 backdrop-blur-sm border border-slate-700/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl">
                <Zap className="w-6 h-6 text-yellow-400" />
                B2-Niveau bedeutet:
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {learningOutcomes.map((outcome, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <Star className="w-5 h-5 text-yellow-400 mt-0.5 flex-shrink-0" />
                    <span className="text-white/80">{outcome}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Course Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          <Card className="text-center bg-slate-800/30 backdrop-blur-sm border border-slate-700/50">
            <CardContent className="p-6">
              <div className="text-3xl font-bold text-red-400 mb-2">42</div>
              <div className="text-sm text-white/60">Всего уроков</div>
            </CardContent>
          </Card>
          
          <Card className="text-center bg-slate-800/30 backdrop-blur-sm border border-slate-700/50">
            <CardContent className="p-6">
              <div className="text-3xl font-bold text-green-400 mb-2">650+</div>
              <div className="text-sm text-white/60">Упражнений</div>
            </CardContent>
          </Card>
          
          <Card className="text-center bg-slate-800/30 backdrop-blur-sm border border-slate-700/50">
            <CardContent className="p-6">
              <div className="text-3xl font-bold text-purple-400 mb-2">30-40</div>
              <div className="text-sm text-white/60">Минут на урок</div>
            </CardContent>
          </Card>
          
          <Card className="text-center bg-slate-800/30 backdrop-blur-sm border border-slate-700/50">
            <CardContent className="p-6">
              <div className="text-3xl font-bold text-orange-400 mb-2">4.8</div>
              <div className="text-sm text-white/60">Рейтинг курса</div>
            </CardContent>
          </Card>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-gradient-to-r from-red-600 to-yellow-600 rounded-3xl p-12 shadow-2xl">
          <Globe className="w-16 h-16 mx-auto mb-6 animate-pulse" />
          <h3 className="text-3xl font-bold mb-4">Bereit für fortgeschrittenes Deutsch?</h3>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Курс B2 откроет для вас возможности работы и учебы в немецкоязычных странах. 
            Достигните уровня свободного владения немецким языком.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/lessons/german/b1">
              <Button size="lg" variant="secondary" className="text-lg px-8 py-4">
                <ArrowLeft className="w-5 h-5 mr-2" />
                Mit B1 beginnen
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="text-lg px-8 py-4 bg-white/10 backdrop-blur-sm hover:bg-white/20 border-white/30 text-white hover:text-white" disabled>
              <Lock className="w-5 h-5 mr-2" />
              B2 bald verfügbar
            </Button>
          </div>
        </div>
      </main>
    </div>
  )
}