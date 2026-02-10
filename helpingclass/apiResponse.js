class apiResponse {
    constructor(data) {
        this.is_success = true;
        this.official_email = process.env.OFFICIAL_EMAIL;
        this.data = data;
    }
}

export { apiResponse };
