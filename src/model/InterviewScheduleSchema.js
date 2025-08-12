const InterviewScheduleSchema = {
  candidateName: { type: 'string', required: true },
  position: { type: 'string', required: true },
  recruiterName: { type: 'string', required: true },
  interviewDate: { type: 'string', required: true },
  interviewTime: { type: 'string', required: true },
  meetingMode: { type: 'string', enum: ['Online', 'Offline'], required: true },
  durationMinutes: { type: 'number', default: 30 },
  sendNotification: { type: 'boolean', default: false },
  status: { type: 'string', enum: ['Scheduled', 'Cancelled', 'Completed', 'Rescheduled'], default: 'Scheduled' },
  createdAt: { type: 'string', default: () => new Date().toISOString() },
  updatedAt: { type: 'string', default: () => new Date().toISOString() },

  //  Rescheduling Info
  rescheduled: {
    type: 'boolean',
    default: false
  },
  previousSchedule: {
    type: 'object',
    default: null, // if never rescheduled
    fields: {
      interviewDate: { type: 'string' },
      interviewTime: { type: 'string' },
      updatedAt: { type: 'string' }
    }
  }
};

export default InterviewScheduleSchema;