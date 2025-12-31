'use client'

import { useTranslation } from '@/hooks/use-language'
import { useTheme } from '@/hooks/use-theme'

export default function WelcomePage() {
  const { t } = useTranslation()
  const { theme, toggleTheme } = useTheme()

  return (
    <div className="min-h-screen app-bg-primary flex flex-col items-center justify-center p-8">
      <div className="max-w-4xl w-full space-y-8">
        {/* Header */}
        <div className="text-center space-y-4 animate-fade-in">
          <h1 className="app-text-5xl app-text-primary font-bold">
            {t('welcome.title')}
          </h1>
          <p className="app-text-xl app-text-secondary">
            {t('welcome.subtitle')}
          </p>
          <p className="app-text-lg app-text-tertiary max-w-2xl mx-auto">
            {t('welcome.description')}
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <div className="app-bg-card p-6 rounded-lg app-border-primary border app-text-primary animate-slide-up">
            <div className="space-y-3">
              <h3 className="app-text-2xl app-text-brand font-semibold">
                {t('welcome.features.userManagement.title')}
              </h3>
              <p className="app-text-md app-text-secondary">
                {t('welcome.features.userManagement.description')}
              </p>
            </div>
          </div>

          <div className="app-bg-card p-6 rounded-lg app-border-primary border app-text-primary animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <div className="space-y-3">
              <h3 className="app-text-2xl app-text-brand font-semibold">
                {t('welcome.features.systemMonitoring.title')}
              </h3>
              <p className="app-text-md app-text-secondary">
                {t('welcome.features.systemMonitoring.description')}
              </p>
            </div>
          </div>

          <div className="app-bg-card p-6 rounded-lg app-border-primary border app-text-primary animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <div className="space-y-3">
              <h3 className="app-text-2xl app-text-brand font-semibold">
                {t('welcome.features.configuration.title')}
              </h3>
              <p className="app-text-md app-text-secondary">
                {t('welcome.features.configuration.description')}
              </p>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="text-center mt-12 animate-scale-in">
          <button
            onClick={() => {
              // Add navigation logic here
              console.log('Get started clicked')
            }}
            className="app-bg-button hover:app-bg-button-hover active:app-bg-button-active app-text-inverse px-8 py-3 rounded-lg app-text-lg font-medium transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            {t('welcome.getStarted')}
          </button>
        </div>

        {/* Theme Toggle */}
        <div className="text-center mt-8">
          <button
            onClick={toggleTheme}
            className="app-text-md app-text-muted hover:app-text-primary transition-colors"
          >
            {t('common.theme')}: {theme}
          </button>
        </div>
      </div>
    </div>
  )
}

