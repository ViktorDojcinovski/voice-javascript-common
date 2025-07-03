type Contact = {
    userId: string;
    listId: string;
    email: string;
    first_name: string;
    last_name: string;
    company?: string;
    phone?: string;
    capacity?: string;
    title?: string;
    accountName?: string;
    recordType?: string;
    linkedIn?: string;
    state?: string;
    subject?: string;
    city?: string;
    timezone?: string;
    actions: {
        result: string;
        notes: string;
        timestamp: string;
    }[];
    talkingPoints?: [string];
    status?: string;
    [key: string]: any;
};
export default Contact;
