'use client'

import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ThemeToggle } from '@/components/theme-toggle'
import { BookOpen, Play, Clock, Star, ArrowLeft, CheckCircle, Lock, Trophy, Users, MessageCircle, PenTool, Globe, Target, Zap } from 'lucide-react'

const courseModules = [
  {
    id: 'advanced-grammar',
    title: 'Advanced Grammar',
    description: 'Продвинутые грамматические структуры',
    subtitle: 'Сложные конструкции, модальные глаголы, сложные времена',
    icon: BookOpen,
    color: 'from-purple-500 to-purple-600',
    bgColor: 'from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20',
    status: 'Скоро доступно',
    lessons: 8
  },
  {
    id: 'business-english',
    title: 'Business English',
    description: 'Деловой английский язык',
    subtitle: 'Презентации, переговоры, деловая переписка',
    icon: Users,
    color: 'from-green-500 to-green-600',
    bgColor: 'from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20',
    status: 'Скоро доступно',
    lessons: 10
  },
  {
    id: 'academic-english',
    title: 'Academic English',
    description: 'Академический английский',
    subtitle: 'Научные тексты, эссе, исследования, IELTS',
    icon: PenTool,
    color: 'from-blue-500 to-blue-600',
    bgColor: 'from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20',
    status: 'Скоро доступно',
    lessons: 12
  },
  {
    id: 'advanced-communication',
    title: 'Advanced Communication',
    description: 'Продвинутое общение',
    subtitle: 'Дебаты, аргументация, сложные дискуссии',
    icon: MessageCircle,
    color: 'from-orange-500 to-orange-600',
    bgColor: 'from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20',
    status: 'Скоро доступно',
    lessons: 9
  }
]

const courseFeatures = [
  'Расширенный лексический запас',
  'Сложные грамматические структуры',
  'Академическое письмо и эссе',
  'Продвинутые навыки аудирования',
  'Свободное владение идиомами',
  'Стилистические особенности языка',
  'Критическое мышление на английском',
  'Профессиональная коммуникация'
]

const learningOutcomes = [
  'Понимание сложных текстов',
  'Свободное общение на любые темы',
  'Написание структурированных эссе',
  'Участие в дебатах и дискуссиях',
  'Анализ и критика информации',
  'Профессиональная презентация идей'
]

export default function EnglishB2Page() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white">
      {/* Header */}
      <header className="bg-slate-800/50 backdrop-blur-sm border-b border-slate-700/50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/lessons" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-600 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-lg">L</span>
              </div>
              <span className="text-2xl font-bold">LinguaFlow</span>
            </Link>
            <div className="flex items-center space-x-4">
              <ThemeToggle />
              <Link href="/lessons">
                <Button variant="outline" className="border-slate-600 hover:bg-slate-700">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Назад к урокам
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
            <div className="text-4xl">🇬🇧</div>
            <Badge className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 text-sm">
              Продвинутый уровень английского языка
            </Badge>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Английский язык - B2 (Upper-Intermediate)
          </h1>
          
          <p className="text-xl text-white/80 mb-8 max-w-3xl mx-auto leading-relaxed">
            Продвинутый уровень английского языка для профессионального и академического использования. 
            Развивайте навыки критического мышления и свободного общения.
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
                      {module.lessons} уроков
                    </Badge>
                  </div>
                  
                  <CardTitle className="text-2xl mb-2 group-hover:text-blue-400 transition-colors">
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
                  
                  <Link href={`/lessons/english/b2/${module.id}`}>
                    <Button 
                      className={`w-full bg-gradient-to-r ${module.color} hover:opacity-90 transition-opacity`}
                      disabled
                    >
                      <Play className="w-4 h-4 mr-2" />
                      Начать модуль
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
                <Target className="w-6 h-6 text-blue-400" />
                Что вы изучите:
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
                Уровень B2 означает:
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
              <div className="text-3xl font-bold text-blue-400 mb-2">39</div>
              <div className="text-sm text-white/60">Всего уроков</div>
            </CardContent>
          </Card>
          
          <Card className="text-center bg-slate-800/30 backdrop-blur-sm border border-slate-700/50">
            <CardContent className="p-6">
              <div className="text-3xl font-bold text-green-400 mb-2">780+</div>
              <div className="text-sm text-white/60">Упражнений</div>
            </CardContent>
          </Card>
          
          <Card className="text-center bg-slate-800/30 backdrop-blur-sm border border-slate-700/50">
            <CardContent className="p-6">
              <div className="text-3xl font-bold text-purple-400 mb-2">25-35</div>
              <div className="text-sm text-white/60">Минут на урок</div>
            </CardContent>
          </Card>
          
          <Card className="text-center bg-slate-800/30 backdrop-blur-sm border border-slate-700/50">
            <CardContent className="p-6">
              <div className="text-3xl font-bold text-orange-400 mb-2">4.9</div>
              <div className="text-sm text-white/60">Рейтинг курса</div>
            </CardContent>
          </Card>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-12 shadow-2xl">
          <Globe className="w-16 h-16 mx-auto mb-6 animate-pulse" />
          <h3 className="text-3xl font-bold mb-4">Готовы к продвинутому уровню?</h3>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Курс B2 откроет для вас новые возможности в карьере и образовании. 
            Достигните уровня свободного владения английским языком.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/lessons/english/b1">
              <Button size="lg" variant="secondary" className="text-lg px-8 py-4">
                <ArrowLeft className="w-5 h-5 mr-2" />
                Начать с B1
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="text-lg px-8 py-4 bg-white/10 backdrop-blur-sm hover:bg-white/20 border-white/30 text-white hover:text-white" disabled>
              <Lock className="w-5 h-5 mr-2" />
              B2 скоро доступен
            </Button>
          </div>
        </div>
      </main>
    </div>
  )
}