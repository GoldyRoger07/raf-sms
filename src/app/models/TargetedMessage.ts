export class TargetMessage  {
    constructor(
        public id = 0, 
        public sender = "Mon Cash",
        public keywords = ["recu,Txn ID:"],
        public apiUrl = "https://example.com/api/receive-sms",
    ) {}
}
