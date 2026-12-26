import type { JSX } from 'react'
import type { SubmitHandler } from 'react-hook-form'

import React from 'react'
import { useForm } from 'react-hook-form'

import Box from '@src/components/Box'
import Input from '@src/components/Input'
import ProgressButton from '@src/components/ProgressButton'
import useTranslate from '@src/i18n/useTranslate'
import _Section from '@src/screens/Home/components/Section'
import { styled } from '@src/stitches.config'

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
    <Section>
      <Box>
        <h2>{t('Home.NewsletterSection.title')}</h2>
        <p>{t('Home.NewsletterSection.description')}</p>
      </Box>
      <Box
        css={{
          display: 'flex',
          gap: '1em',
          flexDirection: 'column',
          justifyContent: 'center',
        }}
      >
        <Form
          onSubmit={(event) => {
            void handleSubmit(event)
          }}
        >
          <Input
            css={{ flex: 1 }}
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
        </Form>
        <Box>
          {isSubmitSuccessful ? (
            <span role="alert">{t('Home.NewsletterSection.success')}</span>
          ) : errors.email ? (
            <span role="alert">{errors.email.message}</span>
          ) : (
            <span>&nbsp;</span>
          )}
        </Box>
      </Box>
    </Section>
  )
}

const Form = styled('form', {
  display: 'flex',
  gap: '1em',
})

const Section = styled(_Section, {
  'display': 'grid',
  'gridTemplateColumns': 'minmax(0, 1fr)',

  '@md': {
    gap: '2rem',
    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  },
})

export default NewsletterSection
