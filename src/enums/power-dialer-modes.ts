export enum PowerDialerMode {
  NEXT_AFTER_CALL = "NEXT_AFTER_CALL", // Call next record after ending call,
  WAIT_SECONDS_BEFORE_CALLING = "WAIT_SECONDS_BEFORE_CALLING", // Wait how many seconds before calling,
  CALL_AFTER_PERFORMED_ACTION = "CALL_AFTER_PERFORMED_ACTION", // Call next record when currently performed action is finished,
}
