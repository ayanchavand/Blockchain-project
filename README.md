📘 Blockchain-Based Attendance Ledger

A tamper-evident attendance tracking system built with a lightweight blockchain.

🚀 Overview

This project is a simple web application that stores student attendance using a custom blockchain implemented in JavaScript.
Each attendance entry is saved as a hashed block linked to the previous block, forming a chain where any tampering becomes instantly detectable.

It serves as a clean, educational demonstration of core blockchain concepts—immutability, hashing, and data integrity—without the complexity of networks, nodes, or smart contracts.

🧠 Key Features

Blockchain-Backed Records
Each attendance entry contains a timestamp, student details, and the hash of the previous block.

Tamper-Evident Design
Modifying any record breaks the hash chain and is immediately detected during verification.

Spreadsheet-Style UI
A simple, React-based interface to add entries and view the block ledger.

Chain Verification
One-click validation to verify the integrity of the entire chain.

Local Storage Persistence
All blockchain data is stored in the browser for quick demos and testing.

🏗️ Tech Stack

React + Vite — frontend & UI

JavaScript — custom blockchain implementation

Browser Crypto API — SHA-256 hashing

LocalStorage — data persistence

CSS / Tailwind (optional) — styling

📦 How It Works

Every attendance entry is converted into a Block object.

The block’s hash is generated from its data + timestamp + previous block’s hash.

Blocks are appended to the chain, forming a linked ledger.

Altering any row changes its hash, breaking the entire chain.

Verification recomputes hashes and checks if the chain is valid.