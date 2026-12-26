import type { JSX } from 'react'
import type { SubmitHandler } from 'react-hook-form'

import React from 'react'
import { useForm } from 'react-hook-form'

import Input from '@src/components/Input'
import ProgressButton from '@src/components/ProgressButton'
import useTranslate from '@src/i18n/useTranslate'
import Section from '@src/screens/Home/components/Section'

interface FormData {
  email: string
}

const NewsletterSection = (): JSX.Element => {
  const t = useTranslate()
  const {
    register,
    formState: { errors, isSubmitting, isSubmitSuccessful },
    setError,
    handleSubmit: createSubmitHandler,
  } = useForm<FormData>()

  // TODO: This section is commented out in Home.tsx. Before restoring it, send
  // the email to a newsletter backend here, then call `reset()` on success.
  const onSubmit: SubmitHandler<FormData> = () => {
    setError('email', {
      message: t('Home.NewsletterSection.errors.unknown', 'not implemented'),
    })
  }

  const handleSubmit = createSubmitHandler(onSubmit)

  return (
    <Section className="grid grid-cols-1 md:grid-cols-2 md:gap-8">
      <div>
        <h2>{t('Home.NewsletterSection.title')}</h2>
        <p>{t('Home.NewsletterSection.description')}</p>
      </div>
      <div className="flex flex-col justify-center gap-[1em]">
        <form
          className="flex gap-[1em]"
          onSubmit={(event) => {
            void handleSubmit(event)
          }}
        >
          <Input
            className="flex-1"
            placeholder={t('Home.NewsletterSection.emailPlaceholder')}
            type="email"
            {...register('email', {
              required: t('Home.NewsletterSection.errors.required.email'),
            })}
            aria-invalid={errors.email ? 'true' : 'false'}
          />
          <ProgressButton inProgress={isSubmitting} type="submit">
            {t('Home.NewsletterSection.subscribe')}
          </ProgressButton>
        </form>
        <div>
          {isSubmitSuccessful ? (
            <span role="alert">{t('Home.NewsletterSection.success')}</span>
          ) : errors.email ? (
            <span role="alert">{errors.email.message}</span>
          ) : (
            <span>&nbsp;</span>
          )}
        </div>
      </div>
    </Section>
  )
}

export default NewsletterSection
