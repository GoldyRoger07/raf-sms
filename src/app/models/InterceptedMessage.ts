export class InterceptedMessage  {
    constructor(
        public id = 0, 
        public code = "",
        public sender = "",
        public content = "",
        public createdAt = new Date(),
        public isSend = false
    ) {}
}