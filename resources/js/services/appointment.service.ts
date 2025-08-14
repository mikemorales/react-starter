import { BaseService } from './base.service'

class AppointmentService extends BaseService {
  constructor() {
    super('manager/appointment')
  }

}

export const appointmentService = new AppointmentService()