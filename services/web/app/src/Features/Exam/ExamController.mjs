import AuthenticationController from '../Authentication/AuthenticationController.mjs'
import SessionManager from '../Authentication/SessionManager.mjs'
import { expressify } from '@overleaf/promise-utils'
import ProjectCreationHandler from '../Project/ProjectCreationHandler.mjs'
import logger from '@overleaf/logger'

export default {
  createExamPage: expressify(async (req, res) => {
    const user = SessionManager.getSessionUser(req.session)
    res.render('project/create-exam', {
      title: 'Create Exam',
      user,
    })
  }),

  createExam: expressify(async (req, res) => {
    const user = SessionManager.getSessionUser(req.session)
    const { examName, examDescription } = req.body

    try {
      // Create a new project for the exam
      const project = await ProjectCreationHandler.createBlankProject(user._id, examName)

      // You can add exam-specific logic here
      logger.info({ userId: user._id, projectId: project._id }, 'Exam project created')

      // Redirect to the project editor
      res.redirect(`/project/${project._id}`)
    } catch (error) {
      logger.error({ err: error, userId: user._id }, 'Error creating exam project')
      res.status(500).send('Error creating exam')
    }
  }),
}