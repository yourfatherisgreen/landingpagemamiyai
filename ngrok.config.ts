export default {
    url: "https://your-reserved-domain.ngrok.app",
    trafficPolicy: `
on_http_request:
  - actions:
      - type: basic-auth
        config:
          credentials:
            - "user:password123"
`,
};