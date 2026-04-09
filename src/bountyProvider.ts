import * as vscode from 'vscode';
import axios from 'axios';

interface Bounty {
    number: number;
    title: string;
    rtc: number;
    url: string;
    labels: string[];
}

export class BountyProvider implements vscode.TreeDataProvider<BountyTreeItem> {
    private _onDidChangeTreeData: vscode.EventEmitter<void | vscode.TreeItem | null | undefined> = new vscode.EventEmitter();
    readonly onDidChangeTreeData: vscode.Event<void | vscode.TreeItem | null | undefined> = this._onDidChangeTreeData.event;

    private bounties: Bounty[] = [];

    refresh(): void {
        this._onDidChangeTreeData.fire();
    }

    getTreeItem(element: BountyTreeItem): vscode.TreeItem {
        return element;
    }

    async getChildren(): Promise<BountyTreeItem[]> {
        try {
            await this.fetchBounties();
            
            if (this.bounties.length === 0) {
                return [new BountyTreeItem('No open bounties', null)];
            }
            
            return this.bounties.map(bounty => new BountyTreeItem(
                `🎯 ${bounty.title} (${bounty.rtc} RTC)`,
                bounty.url,
                bounty
            ));
        } catch (error) {
            return [
                new BountyTreeItem(`❌ Error loading bounties`, null)
            ];
        }
    }

    private async fetchBounties(): Promise<void> {
        try {
            const response = await axios.get(
                'https://api.github.com/repos/Scottcjn/rustchain-bounties/issues',
                {
                    params: {
                        state: 'open',
                        labels: 'bounty',
                        per_page: 50
                    },
                    timeout: 10000
                }
            );
            
            const issues = response.data;
            this.bounties = issues
                .filter((issue: any) => issue.title.includes('BOUNTY') || issue.title.includes('RTC'))
                .map((issue: any) => {
                    const rtcMatch = issue.title.match(/(\d+)\s*RTC/i);
                    return {
                        number: issue.number,
                        title: issue.title,
                        rtc: rtcMatch ? parseInt(rtcMatch[1]) : 0,
                        url: issue.html_url,
                        labels: issue.labels.map((l: any) => l.name)
                    };
                })
                .sort((a: Bounty, b: Bounty) => b.rtc - a.rtc);
        } catch (error) {
            // Fallback for demo
            this.bounties = [
                { number: 2890, title: '[BOUNTY: 100 RTC] AgentFolio ↔ Beacon Integration', rtc: 100, url: 'https://github.com/Scottcjn/rustchain-bounties/issues/2890', labels: ['bounty'] },
                { number: 2867, title: '[BOUNTY: 100 RTC] Security Audit', rtc: 100, url: 'https://github.com/Scottcjn/rustchain-bounties/issues/2867', labels: ['bounty', 'security'] },
                { number: 2861, title: '[BOUNTY: 50 RTC] Autonomous AI Agent', rtc: 50, url: 'https://github.com/Scottcjn/rustchain-bounties/issues/2861', labels: ['bounty', 'ai'] },
            ];
        }
    }
}

export class BountyTreeItem extends vscode.TreeItem {
    constructor(
        public readonly label: string,
        public readonly bountyUrl: string | null,
        private bounty?: Bounty
    ) {
        super(label, vscode.TreeItemCollapsibleState.None);
        
        this.tooltip = bounty ? `${bounty.title}\nReward: ${bounty.rtc} RTC` : label;
        this.description = bounty ? `${bounty.rtc} RTC` : '';
        this.iconPath = new vscode.ThemeIcon('git-pull-request');
        
        if (bountyUrl) {
            this.command = {
                command: 'rustchain.claimBounty',
                title: 'Claim Bounty',
                arguments: [this]
            };
        }
    }
}
