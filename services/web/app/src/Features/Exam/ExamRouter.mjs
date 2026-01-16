import ExamController from './ExamController.mjs'
import AuthenticationController from '../Authentication/AuthenticationController.mjs'

export default {
  apply(webRouter) {
    webRouter.get(
      '/project/create-exam',
      AuthenticationController.requireLogin(),
      ExamController.createExamPage
    )

    webRouter.post(
      '/project/create-exam',
      AuthenticationController.requireLogin(),
      ExamController.createExam
    )
  },
}