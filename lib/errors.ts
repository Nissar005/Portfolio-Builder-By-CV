/** An error whose message is safe to show to the person uploading a resume. */
export class UserFacingError extends Error {
  constructor(message: string, readonly status = 422) { super(message); this.name = "UserFacingError"; }
}
