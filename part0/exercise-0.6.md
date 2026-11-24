```mermaid
sequenceDiagram
    participant browser
    participant server

    browser->>server: POST https://studies.cs.helsinki.fi/exampleapp/_new_note_spa
    activate server
    server-->>browser: 201 Created [{"message":"note created"}]
    deactivate server
```