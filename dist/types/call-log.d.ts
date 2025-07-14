import { TwilioFinalStatus } from "../enums";
type CallLog = {
    id: string;
    sid: string;
    userId: string;
    contactId: string;
    listId: string;
    direction: string;
    startedAt: Date;
    connectedAt: Date | null;
    endedAt: Date;
    durationSec: number;
    lastStatus: TwilioFinalStatus;
    answeredBy: "human" | "machine" | null;
    resultLabel: string;
    needsFollowUp: boolean;
    followUpAt: Date | null;
    recordingSid?: string;
    recordingUrl?: string;
    recordingDuration?: number;
    action?: {
        result: string;
        notes: string;
        timestamp: string;
    };
};
export default CallLog;
