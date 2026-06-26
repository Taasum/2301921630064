import axios from "axios";

const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJhaWRzMjMwMjhAZ2xiaXRtLmFjLmluIiwiZXhwIjoxNzgyNDU1ODQwLCJpYXQiOjE3ODI0NTQ5NDAsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiIwOGIxN2E1OS0yMTBkLTQ5OTItOGNlZS1iMWVmYTQzODRhYzciLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJ0YWJhc3N1bSIsInN1YiI6ImExMDJhMjhlLTBjMWQtNGU4NC1hY2U4LWFkMzI3ZGM4OTIyNSJ9LCJlbWFpbCI6ImFpZHMyMzAyOEBnbGJpdG0uYWMuaW4iLCJuYW1lIjoidGFiYXNzdW0iLCJyb2xsTm8iOiIyMzAxOTIxNjMwMDY0IiwiYWNjZXNzQ29kZSI6Inh4a0puayIsImNsaWVudElEIjoiYTEwMmEyOGUtMGMxZC00ZTg0LWFjZTgtYWQzMjdkYzg5MjI1IiwiY2xpZW50U2VjcmV0IjoiS3RhcWFNVFhtc2JOZ1ZCeSJ9.6tBgn35qUr73aVlp_mPZzroIOBB2lFUzFVGTYaYY32A";

const api = axios.create({
    baseURL: "http://4.224.186.213/evaluation-service",
    headers: {
        Authorization: `Bearer ${TOKEN}`,
        "Content-Type": "application/json"
    }
});

export async function getNotifications() {

    try {

        const response = await api.get("/notifications");

        return response.data.notifications;

    } catch (err) {

        throw err;

    }

}