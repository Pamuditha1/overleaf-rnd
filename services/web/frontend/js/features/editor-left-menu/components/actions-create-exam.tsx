import { useCallback } from 'react'
import { useTranslation } from 'react-i18next'
import LeftMenuButton from './left-menu-button'
import * as eventTracking from '../../../infrastructure/event-tracking'

export default function ActionsCreateExam() {
  const { t } = useTranslation()

  const handleCreateExam = useCallback(() => {
    eventTracking.sendMB('left-menu-create-exam')
    // Navigate to the create exam page
    window.location.href = '/project/create-exam'
  }, [])

  return (
    <LeftMenuButton onClick={handleCreateExam} icon="assignment">
      {t('create_exam')}
    </LeftMenuButton>
  )
}