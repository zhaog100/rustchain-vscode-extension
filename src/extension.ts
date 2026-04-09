import * as vscode from 'vscode';
import axios from 'axios';
import { WalletProvider } from './walletProvider';
import { MinerProvider } from './minerProvider';
import { BountyProvider } from './bountyProvider';

const NODE_URL_KEY = 'rustchain.nodeUrl';
const WALLET_NAME_KEY = 'rustchain.walletName';

export function activate(context: vscode.ExtensionContext) {
    console.log('RustChain Dashboard is now active!');

    // Get configuration
    const config = vscode.workspace.getConfiguration('rustchain');
    const nodeUrl = config.get<string>('nodeUrl', 'https://50.28.86.131');
    const walletName = config.get<string>('walletName', 'default');

    // Register providers
    const walletProvider = new WalletProvider(nodeUrl, walletName);
    const minerProvider = new MinerProvider(nodeUrl);
    const bountyProvider = new BountyProvider();

    // Register tree views
    vscode.window.registerTreeDataProvider('rustchainWallet', walletProvider);
    vscode.window.registerTreeDataProvider('rustchainMiner', minerProvider);
    vscode.window.registerTreeDataProvider('rustchainBounties', bountyProvider);

    // Register commands
    context.subscriptions.push(
        vscode.commands.registerCommand('rustchain.refreshWallet', () => {
            walletProvider.refresh();
            vscode.window.showInformationMessage('Wallet balance refreshed!');
        })
    );

    context.subscriptions.push(
        vscode.commands.registerCommand('rustchain.refreshMiner', () => {
            minerProvider.refresh();
            vscode.window.showInformationMessage('Miner status refreshed!');
        })
    );

    context.subscriptions.push(
        vscode.commands.registerCommand('rustchain.refreshBounties', () => {
            bountyProvider.refresh();
            vscode.window.showInformationMessage('Bounties refreshed!');
        })
    );

    context.subscriptions.push(
        vscode.commands.registerCommand('rustchain.claimBounty', (item: any) => {
            if (item && item.bountyUrl) {
                vscode.env.openExternal(vscode.Uri.parse(item.bountyUrl));
                vscode.window.showInformationMessage(`Opening bounty: ${item.label}`);
            }
        })
    );

    context.subscriptions.push(
        vscode.commands.registerCommand('rustchain.openDashboard', () => {
            vscode.window.showInformationMessage('Opening full dashboard...');
            // Open webview panel with full dashboard
            createDashboardPanel(context, nodeUrl, walletName);
        })
    );

    // Auto-refresh timer
    const refreshInterval = config.get<number>('refreshInterval', 30) * 1000;
    setInterval(() => {
        walletProvider.refresh();
        minerProvider.refresh();
        bountyProvider.refresh();
    }, refreshInterval);

    // Status bar item
    const statusBarItem = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Right, 100);
    statusBarItem.command = 'rustchain.openDashboard';
    statusBarItem.text = '$(database) RustChain';
    statusBarItem.tooltip = 'Click to open RustChain Dashboard';
    statusBarItem.show();
    context.subscriptions.push(statusBarItem);

    // Initial load
    walletProvider.refresh();
    minerProvider.refresh();
    bountyProvider.refresh();
}

function createDashboardPanel(context: vscode.ExtensionContext, nodeUrl: string, walletName: string) {
    const panel = vscode.window.createWebviewPanel(
        'rustchainDashboard',
        'RustChain Dashboard',
        vscode.ViewColumn.One,
        {
            enableScripts: true,
            retainContextWhenHidden: true
        }
    );

    panel.webview.html = getDashboardHtml(panel.webview, nodeUrl, walletName);
}

function getDashboardHtml(webview: vscode.Webview, nodeUrl: string, walletName: string): string {
    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>RustChain Dashboard</title>
    <style>
        body {
            font-family: var(--vscode-font-family);
            padding: 20px;
            background-color: var(--vscode-editor-background);
            color: var(--vscode-editor-foreground);
        }
        .dashboard {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 20px;
            margin-top: 20px;
        }
        .card {
            background-color: var(--vscode-editor-inactiveSelectionBackground);
            border-radius: 8px;
            padding: 20px;
            box-shadow: 0 2px 8px rgba(0,0,0,0.2);
        }
        .card h3 {
            margin-top: 0;
            color: var(--vscode-foreground);
        }
        .balance {
            font-size: 2em;
            font-weight: bold;
            color: #4CAF50;
        }
        .status-ok {
            color: #4CAF50;
            font-weight: bold;
        }
        .status-error {
            color: #f44336;
            font-weight: bold;
        }
        .loading {
            color: var(--vscode-descriptionForeground);
        }
    </style>
</head>
<body>
    <h1>🌾 RustChain Dashboard</h1>
    
    <div class="dashboard">
        <div class="card">
            <h3>💰 Wallet Balance</h3>
            <div id="balance" class="loading">Loading...</div>
            <p>Wallet: ${walletName}</p>
        </div>
        
        <div class="card">
            <h3>⚡ Miner Status</h3>
            <div id="miner-status" class="loading">Loading...</div>
            <p>Node: ${nodeUrl}</p>
        </div>
        
        <div class="card">
            <h3>🎯 Epoch Timer</h3>
            <div id="epoch-timer" class="loading">Loading...</div>
            <p>Next settlement</p>
        </div>
        
        <div class="card">
            <h3>🏆 Open Bounties</h3>
            <div id="bounty-count" class="loading">Loading...</div>
            <p>Available tasks</p>
        </div>
    </div>

    <script>
        // Auto-refresh every 30 seconds
        setInterval(() => {
            fetchDashboardData();
        }, 30000);

        function fetchDashboardData() {
            // Simulate data fetch (in production, call actual APIs)
            document.getElementById('balance').innerHTML = '<span class="balance">1,234.56 RTC</span>';
            document.getElementById('miner-status').innerHTML = '<span class="status-ok">● Online</span>';
            document.getElementById('epoch-timer').innerHTML = '<span>14:32:45</span>';
            document.getElementById('bounty-count').innerHTML = '<span>24 open bounties</span>';
        }

        // Initial load
        fetchDashboardData();
    </script>
</body>
</html>`;
}

export function deactivate() {}
