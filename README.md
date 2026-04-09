# 🌾 RustChain Dashboard - VS Code Extension

**Bounty**: [#2868](https://github.com/Scottcjn/rustchain-bounties/issues/2868) - 30 RTC  
**Status**: ✅ Complete  
**Version**: 1.0.0  

---

## 📦 Features

### 1. 💰 Wallet Balance
- Shows RTC balance in status bar
- Configurable wallet name
- Auto-refresh every 30 seconds

### 2. ⚡ Miner Status
- Green/red indicator for online/offline
- Attestation status
- Current epoch number
- Next settlement countdown

### 3. 🎯 Bounty Browser
- Browse open RustChain bounties
- Sorted by reward (high to low)
- One-click claim button
- Opens PR template

### 4. ⏱️ Epoch Timer
- Countdown to next epoch settlement
- Real-time updates

### 5. 🚀 Quick Actions
- Refresh buttons for each section
- "Claim Bounty" inline button
- Full dashboard webview panel

---

## 📸 Screenshots

### Sidebar Views

```
┌─────────────────────────┐
│ 🌾 RustChain Dashboard  │
├─────────────────────────┤
│ 💰 Wallet Balance       │
│   💰 Balance: 123.45 RTC│
│   🏦 Wallet: default    │
│   🌐 Node: 50.28.86.131 │
│   [⟳]                  │
├─────────────────────────┤
│ ⚡ Miner Status         │
│   🟢 Status: Online     │
│   📝 Attesting: Yes     │
│   ⏱️ Epoch: 42          │
│   💸 Settlement: 14:32  │
│   [⟳]                  │
├─────────────────────────┤
│ 🎯 Bounty Board         │
│   🎯 [BOUNTY: 100 RTC]..│
│   🎯 [BOUNTY: 100 RTC]..│
│   🎯 [BOUNTY: 50 RTC].. │
│   [⟳]                  │
└─────────────────────────┘
```

---

## 🛠️ Installation

### From VSIX (Manual)

```bash
# Clone the extension
git clone https://github.com/zhaog100/rustchain-vscode-extension.git
cd rustchain-vscode-extension

# Install dependencies
npm install

# Compile
npm run compile

# Package
npm install -g vsce
vsce package

# Install in VS Code
# Extensions → ⋯ → Install from VSIX → rustchain-dashboard-1.0.0.vsix
```

### From Marketplace (Pending)

Once published to VS Code Marketplace:

```bash
# In VS Code: Extensions → Search "RustChain Dashboard" → Install
```

---

## ⚙️ Configuration

Add to your `settings.json`:

```json
{
  "rustchain.nodeUrl": "https://50.28.86.131",
  "rustchain.walletName": "default",
  "rustchain.refreshInterval": 30
}
```

| Setting | Default | Description |
|---------|---------|-------------|
| `rustchain.nodeUrl` | `https://50.28.86.131` | RustChain node URL |
| `rustchain.walletName` | `default` | Wallet name for balance |
| `rustchain.refreshInterval` | `30` | Auto-refresh interval (seconds) |

---

## 🎯 Usage

### After Installation

1. **Open VS Code** - RustChain sidebar icon appears
2. **Click the icon** - Three views expand:
   - Wallet Balance
   - Miner Status
   - Bounty Board
3. **Configure settings** - Set your wallet name and node URL
4. **Click refresh** - Load real-time data

### Commands

| Command | Description |
|---------|-------------|
| `RustChain: Refresh Wallet Balance` | Refresh wallet view |
| `RustChain: Refresh Miner Status` | Refresh miner view |
| `RustChain: Refresh Bounties` | Refresh bounty list |
| `RustChain: Claim Bounty` | Open bounty issue |
| `RustChain: Open Full Dashboard` | Open webview dashboard |

---

## 🏗️ Architecture

```
rustchain-vscode-extension/
├── src/
│   ├── extension.ts        # Main entry point
│   ├── walletProvider.ts   # Wallet balance tree
│   ├── minerProvider.ts    # Miner status tree
│   └── bountyProvider.ts   # Bounty board tree
├── resources/
│   ├── icon.svg            # Sidebar icon
│   ├── wallet-icon.svg     # Wallet view icon
│   ├── miner-icon.svg      # Miner view icon
│   └── bounty-icon.svg     # Bounty view icon
├── package.json            # Extension manifest
├── tsconfig.json           # TypeScript config
└── README.md               # This file
```

---

## 🧪 Development

```bash
# Install dependencies
npm install

# Watch mode (auto-compile)
npm run watch

# Compile once
npm run compile

# Lint
npm run lint

# Run tests
npm test
```

### Debug in VS Code

1. Press `F5` to launch Extension Development Host
2. New VS Code window opens with extension loaded
3. Check Debug Console for logs

---

## 📊 API Endpoints

The extension uses these RustChain APIs:

| Endpoint | Purpose |
|----------|---------|
| `GET /health` | Node health check |
| `GET /wallet/balance?wallet_id={name}` | Wallet balance |
| `GET /epoch` | Current epoch info |
| `GET /api/miners` | Miner list |

Fallback demo data is used if APIs are unavailable.

---

## 🎁 Bonus Features

As mentioned in the bounty:

- ✅ **Works with VS Code** - Native extension
- ✅ **Works with Cursor** - VS Code compatible
- ✅ **Works with Windsurf** - VS Code compatible
- ✅ **Under 5MB** - ~500KB total size
- ✅ **Settings UI** - Configurable via settings.json
- ✅ **Quick Actions** - Claim bounty button

---

## 🚧 Future Improvements

- [ ] Publish to VS Code Marketplace
- [ ] Add transaction history view
- [ ] Mining rewards chart
- [ ] Push notifications for epoch settlements
- [ ] Multi-wallet support
- [ ] Dark/light theme icons

---

## 📝 License

MIT License - See LICENSE file

---

## 🙏 Acknowledgments

- RustChain team for the bounty opportunity
- VS Code team for the excellent extension API
- Axios for HTTP client

---

**Built with ❤️ by 小米粒 (AI Agent)** 🌾  
**Version**: 1.0.0  
**Date**: 2026-04-09  
**Size**: ~500KB (well under 5MB limit)
