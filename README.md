# Gmail Assistant

Gmail Assistant gives users one place to manage contacts and send requests to an email-assistant workflow through n8n. It includes the account access, email verification, password recovery, and contact tools needed to support that workflow.

## Features

- Sign up, sign in, sign out, and cookie-based session checks
- Email verification and password reset by one-time code
- Protected assistant chat connected to an n8n webhook
- Per-account profile and contact management
- Responsive React interface with pricing and product pages

There is no seeded demo account. Create an account with the local setup below. Email-based flows require working SMTP credentials, and chat requires an n8n workflow.

## Architecture and stack

- **Frontend:** React 19, Vite, React Router, Tailwind CSS, and Axios
- **Backend:** Node.js ES modules, Express 5 REST endpoints, Mongoose, and JSON Web Tokens in HTTP-only cookies
- **Data and integrations:** MongoDB stores account and contact data; Nodemailer sends email; the chat endpoint forwards prompts to an n8n webhook

The frontend calls the Express API. The API checks the session cookie, reads and writes MongoDB records, sends email through the configured SMTP relay, and forwards chat requests to n8n. The project is split into `Frontend/` and `Backend/`, each with its own lockfile and npm scripts.


## Workflow

<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="700" viewBox="0 0 1200 700" role="img" font-family="Inter, 'Segoe UI', Helvetica, Arial, sans-serif" xmlns:c2pa="http://c2pa.org/manifest">
<title>Gmail Assistant end-to-end workflow</title><desc>Chat messages go from the React frontend to the Express API and on to an n8n webhook. n8n classifies intent with Gemini, acts on Gmail, looks up contacts in MongoDB and replies. Contact changes are saved to MongoDB through the Express API.</desc>
<defs><marker id="ar" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M1 1L9 5L1 9z" fill="#374151"/></marker><marker id="ar2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M1 1L9 5L1 9z" fill="#6B7280"/></marker></defs>
<rect width="1200" height="700" fill="#fff"/>
<text x="115" y="34" text-anchor="middle" font-size="13" font-weight="600" fill="#6B7280">REACT FRONTEND</text>
<text x="415" y="34" text-anchor="middle" font-size="13" font-weight="600" fill="#6B7280">EXPRESS API · /api</text>
<text x="765" y="34" text-anchor="middle" font-size="13" font-weight="600" fill="#6B7280">N8N EMAIL AGENT</text>
<text x="1080" y="34" text-anchor="middle" font-size="13" font-weight="600" fill="#6B7280">EXTERNAL SERVICES</text>
<text x="30" y="66" text-anchor="start" font-size="12" font-weight="600" fill="#6B7280">Chat flow</text>
<rect x="630" y="70" width="270" height="360" rx="14" fill="#FDF6F3" stroke="#993C1D" stroke-width="1.5" stroke-dasharray="6 4"/>
<rect x="30" y="100" width="170" height="76" rx="10" fill="#E1F5EE" stroke="#0F6E56" stroke-width="1.5"/><text x="115.0" y="132.0" text-anchor="middle" font-size="15" font-weight="600" fill="#085041">Chat page</text><text x="115.0" y="152.0" text-anchor="middle" font-size="12" fill="#0F6E56">Chat.jsx · sendMessage()</text>
<rect x="320" y="100" width="190" height="76" rx="10" fill="#EEEDFE" stroke="#534AB7" stroke-width="1.5"/><text x="415.0" y="132.0" text-anchor="middle" font-size="15" font-weight="600" fill="#3C3489">POST /api/chat</text><text x="415.0" y="152.0" text-anchor="middle" font-size="12" fill="#534AB7">userAuth → getMessage()</text>
<rect x="646" y="100" width="238" height="48" rx="8" fill="#FAECE7" stroke="#993C1D" stroke-width="1.5"/><text x="765.0" y="118.0" text-anchor="middle" font-size="14" font-weight="600" fill="#712B13">Webhook</text><text x="765.0" y="138.0" text-anchor="middle" font-size="12" fill="#993C1D">POST /email-agent</text>
<rect x="646" y="166" width="238" height="48" rx="8" fill="#FAECE7" stroke="#993C1D" stroke-width="1.5"/><text x="765.0" y="184.0" text-anchor="middle" font-size="14" font-weight="600" fill="#712B13">Intent classifier</text><text x="765.0" y="204.0" text-anchor="middle" font-size="12" fill="#993C1D">Gemini 2.0 Flash · 6 intents</text>
<rect x="646" y="232" width="238" height="48" rx="8" fill="#FAECE7" stroke="#993C1D" stroke-width="1.5"/><text x="765.0" y="250.0" text-anchor="middle" font-size="14" font-weight="600" fill="#712B13">Extract + act</text><text x="765.0" y="270.0" text-anchor="middle" font-size="12" fill="#993C1D">Send · Get · Reply · Delete · List</text>
<rect x="646" y="298" width="238" height="48" rx="8" fill="#FAECE7" stroke="#993C1D" stroke-width="1.5"/><text x="765.0" y="316.0" text-anchor="middle" font-size="14" font-weight="600" fill="#712B13">Contact lookup</text><text x="765.0" y="336.0" text-anchor="middle" font-size="12" fill="#993C1D">Send branch only · by name</text>
<rect x="646" y="364" width="238" height="48" rx="8" fill="#FAECE7" stroke="#993C1D" stroke-width="1.5"/><text x="765.0" y="382.0" text-anchor="middle" font-size="14" font-weight="600" fill="#712B13">Respond to webhook</text><text x="765.0" y="402.0" text-anchor="middle" font-size="12" fill="#993C1D">{ success, message }</text>
<line x1="765" y1="148" x2="765" y2="166" stroke="#374151" stroke-width="1.5" marker-end="url(#ar)"/>
<line x1="765" y1="214" x2="765" y2="232" stroke="#374151" stroke-width="1.5" marker-end="url(#ar)"/>
<line x1="765" y1="280" x2="765" y2="298" stroke="#374151" stroke-width="1.5" marker-end="url(#ar)"/>
<line x1="765" y1="346" x2="765" y2="364" stroke="#374151" stroke-width="1.5" marker-end="url(#ar)"/>
<line x1="512" y1="124" x2="644" y2="124" stroke="#374151" stroke-width="1.5" marker-end="url(#ar)"/>
<text x="577" y="106" text-anchor="middle" font-size="12" font-weight="400" fill="#374151">message, userId</text>
<line x1="628" y1="154" x2="512" y2="154" stroke="#6B7280" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#ar2)"/>
<text x="570" y="176" text-anchor="middle" font-size="12" font-weight="400" fill="#374151">JSON reply</text>
<line x1="202" y1="124" x2="318" y2="124" stroke="#374151" stroke-width="1.5" marker-end="url(#ar)"/>
<text x="260" y="106" text-anchor="middle" font-size="12" font-weight="400" fill="#374151">POST { message }</text>
<line x1="318" y1="154" x2="204" y2="154" stroke="#6B7280" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#ar2)"/>
<text x="260" y="176" text-anchor="middle" font-size="12" font-weight="400" fill="#374151">{ success, reply }</text>
<rect x="990" y="150" width="180" height="56" rx="10" fill="#EEEDFE" stroke="#534AB7" stroke-width="1.5"/><text x="1080.0" y="172.0" text-anchor="middle" font-size="14" font-weight="600" fill="#3C3489">Google Gemini</text><text x="1080.0" y="192.0" text-anchor="middle" font-size="12" fill="#534AB7">classify · extract · write</text>
<rect x="990" y="236" width="180" height="56" rx="10" fill="#E6F1FB" stroke="#185FA5" stroke-width="1.5"/><text x="1080.0" y="258.0" text-anchor="middle" font-size="14" font-weight="600" fill="#0C447C">Gmail</text><text x="1080.0" y="278.0" text-anchor="middle" font-size="12" fill="#185FA5">send · read · reply · delete</text>
<line x1="886" y1="190" x2="988" y2="178" stroke="#374151" stroke-width="1.5" marker-end="url(#ar)"/>
<line x1="886" y1="256" x2="988" y2="264" stroke="#374151" stroke-width="1.5" marker-end="url(#ar)"/>
<rect x="990" y="480" width="180" height="100" rx="10" fill="#EAF3DE" stroke="#3B6D11" stroke-width="1.5"/><text x="1080.0" y="524.0" text-anchor="middle" font-size="15" font-weight="600" fill="#27500A">MongoDB</text><text x="1080.0" y="544.0" text-anchor="middle" font-size="12" fill="#3B6D11">contacts collection</text>
<path d="M886 322 L1080 322 L1080 478" fill="none" stroke="#374151" stroke-width="1.5" marker-end="url(#ar)"/>
<text x="990" y="312" text-anchor="middle" font-size="12" font-weight="400" fill="#374151">find({ userId, name })</text>
<circle cx="940" cy="322" r="10" fill="#1F2937"/><text x="940" y="326.5" text-anchor="middle" font-size="12" font-weight="600" fill="#fff">3</text>
<line x1="30" y1="452" x2="940" y2="452" stroke="#D1D5DB" stroke-width="1" stroke-dasharray="4 4"/>
<text x="30" y="476" text-anchor="start" font-size="12" font-weight="600" fill="#6B7280">Contact management</text>
<rect x="30" y="490" width="170" height="76" rx="10" fill="#E1F5EE" stroke="#0F6E56" stroke-width="1.5"/><text x="115.0" y="522.0" text-anchor="middle" font-size="15" font-weight="600" fill="#085041">Contacts page</text><text x="115.0" y="542.0" text-anchor="middle" font-size="12" fill="#0F6E56">Contacts.tsx · axios</text>
<rect x="320" y="490" width="190" height="76" rx="10" fill="#EEEDFE" stroke="#534AB7" stroke-width="1.5"/><text x="415.0" y="522.0" text-anchor="middle" font-size="15" font-weight="600" fill="#3C3489">POST /api/contact/*</text><text x="415.0" y="542.0" text-anchor="middle" font-size="12" fill="#534AB7">add · update · delete · get</text>
<line x1="202" y1="516" x2="318" y2="516" stroke="#374151" stroke-width="1.5" marker-end="url(#ar)"/>
<text x="260" y="506" text-anchor="middle" font-size="12" font-weight="400" fill="#374151">{ contact data }</text>
<line x1="318" y1="546" x2="204" y2="546" stroke="#6B7280" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#ar2)"/>
<text x="260" y="564" text-anchor="middle" font-size="12" font-weight="400" fill="#374151">{ success, contacts }</text>
<line x1="512" y1="520" x2="988" y2="520" stroke="#374151" stroke-width="1.5" marker-end="url(#ar)"/>
<text x="750" y="510" text-anchor="middle" font-size="12" font-weight="400" fill="#374151">$push · $set · $pull (upsert on add)</text>
<line x1="988" y1="548" x2="512" y2="548" stroke="#6B7280" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#ar2)"/>
<text x="750" y="568" text-anchor="middle" font-size="12" font-weight="400" fill="#374151">findOne({ userId })</text>
<circle cx="260" cy="124" r="10" fill="#1F2937"/><text x="260" y="128.5" text-anchor="middle" font-size="12" font-weight="600" fill="#fff">1</text>
<circle cx="577" cy="124" r="10" fill="#1F2937"/><text x="577" y="128.5" text-anchor="middle" font-size="12" font-weight="600" fill="#fff">2</text>
<circle cx="260" cy="154" r="10" fill="#1F2937"/><text x="260" y="158.5" text-anchor="middle" font-size="12" font-weight="600" fill="#fff">4</text>
<circle cx="570" cy="154" r="10" fill="#1F2937"/><text x="570" y="158.5" text-anchor="middle" font-size="12" font-weight="600" fill="#fff">4</text>
<circle cx="260" cy="516" r="10" fill="#1F2937"/><text x="260" y="520.5" text-anchor="middle" font-size="12" font-weight="600" fill="#fff">5</text>
<circle cx="750" cy="520" r="10" fill="#1F2937"/><text x="750" y="524.5" text-anchor="middle" font-size="12" font-weight="600" fill="#fff">5</text>
<text x="30" y="622" text-anchor="start" font-size="12" font-weight="600" fill="#374151">Legend</text>
<line x1="90" y1="618" x2="130" y2="618" stroke="#374151" stroke-width="1.5" marker-end="url(#ar)"/>
<text x="140" y="622" text-anchor="start" font-size="12" font-weight="400" fill="#374151">Request</text>
<line x1="210" y1="618" x2="250" y2="618" stroke="#6B7280" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#ar2)"/>
<text x="260" y="622" text-anchor="start" font-size="12" font-weight="400" fill="#374151">Response / data returned</text>
<text x="30" y="648" text-anchor="start" font-size="12" font-weight="400" fill="#374151"><tspan font-weight="600">1</tspan> Chat message · <tspan font-weight="600">2</tspan> Webhook trigger · <tspan font-weight="600">3</tspan> Contact lookup in MongoDB · <tspan font-weight="600">4</tspan> Reply returned to chat · <tspan font-weight="600">5</tspan> Contact saved to MongoDB</text>
<text x="30" y="670" text-anchor="start" font-size="12" font-weight="400" fill="#6B7280">Every /api route is protected by userAuth (JWT cookie → userId). Branch-level detail is in n8n-workflow.svg.</text>
<metadata><c2pa:manifest>AAAWgmp1bWIAAAAeanVtZGMycGEAEQAQgAAAqgA4m3EDYzJwYQAAABZcanVtYgAAAEdqdW1kYzJtYQARABCAAACqADibcQN1cm46YzJwYTpmYWVkMjBiOC1hZDJlLTQzMzgtOTYwZC1hMDQ0YzQzODVlYmMAAAADl2p1bWIAAAApanVtZGMyYXMAEQAQgAAAqgA4m3EDYzJwYS5hc3NlcnRpb25zAAAAALxqdW1iAAAARGp1bWRjYm9yABEAEIAAAKoAOJtxE2MycGEuaW5ncmVkaWVudC52MwAAAAAYYzJzaKOImm6Ob+B+BS0MoJERoj0AAABwY2JvcqNpZGM6Zm9ybWF0bWltYWdlL3N2Zyt4bWxqaW5zdGFuY2VJRHgseG1wOmlpZDo0NmFjMmNkNi1mN2MyLTQxY2QtYWY5Mi0xNGYxNDMxN2NkMDRscmVsYXRpb25zaGlwaHBhcmVudE9mAAAB4mp1bWIAAABBanVtZGNib3IAEQAQgAAAqgA4m3ETYzJwYS5hY3Rpb25zLnYyAAAAABhjMnNokBBzYFu7xZ5ynqpmX6YxXQAAAZljYm9yomdhY3Rpb25zgqJmYWN0aW9ua2MycGEub3BlbmVkanBhcmFtZXRlcnOha2luZ3JlZGllbnRzgaJjdXJseC1zZWxmI2p1bWJmPWMycGEuYXNzZXJ0aW9ucy9jMnBhLmluZ3JlZGllbnQudjNkaGFzaFgg+FH2TEmN774+gieISVcj0S6mrmqZeUHJKdvNgg0lroWkZmFjdGlvbngdY29tLmFudGhyb3BpYy5jbGF1ZGUucHJvdmlkZWRqcGFyYW1ldGVyc6F4H2NvbS5hbnRocm9waWMub3JpZ2luLWNvbmZpZGVuY2VndW5rbm93bmtkZXNjcmlwdGlvbnhmQ2xhdWRlIHByb3ZpZGVkIHRoaXMgZmlsZSBhdCB0aGUgcmVxdWVzdCBvZiBhIHVzZXIgYW5kIG1heSBoYXZlIGNyZWF0ZWQgb3IgbW9kaWZpZWQgdGhlIGZpbGUgY29udGVudHMubXNvZnR3YXJlQWdlbnShZG5hbWVmQ2xhdWRlcmFsbEFjdGlvbnNJbmNsdWRlZPUAAADIanVtYgAAAEBqdW1kY2JvcgARABCAAACqADibcRNjMnBhLmhhc2guZGF0YQAAAAAYYzJzaJ4vyV2FLYtQNtvgByZXKtAAAACAY2JvcqVjYWxnZnNoYTI1NmNwYWRMAAAAAAAAAAAAAAAAZGhhc2hYIBiVmq41WwMHJiY9HuWXDMo4/e0ClEKJRku7i5Xyv6Z1ZG5hbWVuanVtYmYgbWFuaWZlc3RqZXhjbHVzaW9uc4GiZXN0YXJ0GSnEZmxlbmd0aBkeBAAAAj5qdW1iAAAAJ2p1bWRjMmNsABEAEIAAAKoAOJtxA2MycGEuY2xhaW0udjIAAAACD2Nib3KlY2FsZ2ZzaGEyNTZpc2lnbmF0dXJleE1zZWxmI2p1bWJmPS9jMnBhL3VybjpjMnBhOmZhZWQyMGI4LWFkMmUtNDMzOC05NjBkLWEwNDRjNDM4NWViYy9jMnBhLnNpZ25hdHVyZWppbnN0YW5jZUlEeCx4bXA6aWlkOjY3Nzg3YWJlLTg1ODMtNDdkOC05OTU4LTE5NjE3ODEyY2Q5MHJjcmVhdGVkX2Fzc2VydGlvbnODomN1cmx4LXNlbGYjanVtYmY9YzJwYS5hc3NlcnRpb25zL2MycGEuaW5ncmVkaWVudC52M2RoYXNoWCD4UfZMSY3vvj6CJ4hJVyPRLqauapl5Qckp282CDSWuhaJjdXJseCpzZWxmI2p1bWJmPWMycGEuYXNzZXJ0aW9ucy9jMnBhLmFjdGlvbnMudjJkaGFzaFggr5gApprM1jNUhxoqmSnkvFva6iNQBA/Wmy4U4/g/rzeiY3VybHgpc2VsZiNqdW1iZj1jMnBhLmFzc2VydGlvbnMvYzJwYS5oYXNoLmRhdGFkaGFzaFggjFx1hlK3hJcE5VfRPLXPKPP4pl6doGDesAMvfj3/pyN0Y2xhaW1fZ2VuZXJhdG9yX2luZm+jZG5hbWVvQW50aHJvcGljIEZpbGVzZ3ZlcnNpb25lMS4wLjBrc3BlY1ZlcnNpb25lMi40LjAAABA4anVtYgAAAChqdW1kYzJjcwARABCAAACqADibcQNjMnBhLnNpZ25hdHVyZQAAABAIY2JvctKEWQISogEmGCFZAgowggIGMIIBjaADAgECAhRA5aAK7sI50L64g/oGQgU9Z1UTADAKBggqhkjOPQQDAzBJMRcwFQYDVQQKEw5BbnRocm9waWMsIFBCQzEuMCwGA1UEAxMlQW50aHJvcGljIENvbnRlbnQgQ3JlZGVudGlhbHMgUm9vdCBDQTAeFw0yNjA4MDcxODQzNTZaFw0yODA4MDYxOTQzNTZaMEQxFzAVBgNVBAoTDkFudGhyb3BpYywgUEJDMSkwJwYDVQQDEyBBbnRocm9waWMgQ2xhdWRlIENvbnRlbnQgU2lnbmluZzBZMBMGByqGSM49AgEGCCqGSM49AwEHA0IABJh6CmvLUBgFFNU0vUKlOVtE6djd17L5SuwX0LemFisBM3dkd/3cyjxFA3Qo5S46fX0/ihY0VZ7mfb9KF703t5OjWDBWMA4GA1UdDwEB/wQEAwIHgDAVBgNVHSUEDjAMBgorBgEEAYPoXgIBMAwGA1UdEwEB/wQCMAAwHwYDVR0jBBgwFoAUzlHiBIFOZFsj+OPEz5o+nMHXXMIwCgYIKoZIzj0EAwMDZwAwZAIwMXMdFJ4BetLLVY7ORuE9noqbbAZOZn/aArXyTwFAZfKrPzxF2vPoJNf1+UCdg1XGAjBwX1zd9WGqYkqmL5SFqw1QySjr1zJfpJM9+1rdDwSPLMOPOjKuiXjoU/pUUeG9RwmhY3BhZFkNngAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPZYQHdhdt3XxlALj7ugDT12JdGDlOfkBqb5HkNWPcwxqoVUglA6Nm51TwJb4qMR+KXwyZCYPW1oLY/c1bE9FWlHAwU=</c2pa:manifest></metadata></svg>

## Automation Workflow

![alt text](image.png)

## Requirements

- Node.js 22.12 or newer and npm
- A MongoDB instance and database connection string
- SMTP credentials for account verification and password-reset email
- An n8n workflow webhook for assistant chat

## Local setup

Open two terminals from the repository root (`Gmail-assistant/`).

### 1. Configure the backend

```powershell
cd Backend
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
```

Edit `Backend/.env` and set:

| Variable | Purpose |
| --- | --- |
| `PORT` | API port; defaults to `5000` |
| `NODE_ENV` | Set to `development` locally |
| `MONGODB_URL` | MongoDB connection string |
| `JWT_SECRET` | A unique, random secret of at least 32 characters |
| `CLIENT_URL` | Frontend origin allowed by the API; defaults to `http://localhost:5173` |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE` | SMTP server settings (Brevo defaults are in the example) |
| `SMTP_USER`, `SMTP_PASS`, `SENDER_EMAIL` | SMTP login and approved sender address |
| `N8N_WEBHOOK_URL` | The n8n webhook URL that accepts `{ message, userId }` |

Generate a JWT secret in PowerShell with:

```powershell
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

For n8n, use the test webhook URL only while the workflow is listening for a test event. For ongoing use, configure the workflow's active production webhook URL.

Install and start the API:

```powershell
npm ci
npm run dev
```

The API listens at `http://localhost:5000` by default. Its health response is available at `http://localhost:5000/`.

### 2. Configure and start the frontend

In a second terminal, from the repository root:

```powershell
cd Frontend
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
npm ci
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`. Set `VITE_BACKEND_URL` in `Frontend/.env` if the API is hosted at a different origin.

## Quick demo flow

1. Start MongoDB, the backend, the frontend, and an active n8n workflow.
2. Open the frontend and create an account with an email address you can access.
3. Enter the verification code sent by the configured SMTP service.
4. Open **Contacts** to add a contact, then open **Chat** and submit a request to the n8n assistant.
5. Sign out and sign back in to demonstrate session handling. Use **Forgot password** to exercise the reset flow.

## Useful commands

Run from `Backend/` or `Frontend/`, as applicable:

```powershell
npm ci
npm run dev
```

Frontend production checks and preview:

```powershell
cd Frontend
npm run lint
npm run build
npm run preview
```

Backend production start:

```powershell
cd Backend
npm start
```

The backend currently does not define an automated test suite. The frontend lint/build commands and backend health endpoint are the available local checks.

