class MorsTerminal {
    constructor() {
        this.history = [];
        this.commandHistory = [];
        this.historyIndex = -1;
        this.currentPath = '~/mors';
        
        this.initializeTerminal();
        this.setupEventListeners();
        this.startBootSequence();
    }

    startBootSequence() {
        setTimeout(() => {
            document.getElementById('boot-screen').classList.add('hidden');
            document.getElementById('terminal').classList.remove('hidden');
            this.loadInitialMessages();
            this.focusInput();
        }, 3000);
    }

    initializeTerminal() {
        this.terminalContent = document.getElementById('terminal-content');
        this.commandInput = document.getElementById('command-input');
    }

    setupEventListeners() {
        this.commandInput.addEventListener('keydown', (e) => this.handleKeyDown(e));
        
        // Keep input focused
        document.addEventListener('click', () => {
            if (!document.getElementById('boot-screen').classList.contains('hidden')) return;
            this.focusInput();
        });
    }

    focusInput() {
        this.commandInput.focus();
    }

    loadInitialMessages() {
        const initialMessages = [
            { type: 'system', content: '╔══════════════════════════════════════════════════════════════════╗' },
            { type: 'system', content: '║                    MORS TERMINAL v2.1.4                         ║' },
            { type: 'system', content: '║                  QUANTUM NEURAL INTERFACE                        ║' },
            { type: 'system', content: '╚══════════════════════════════════════════════════════════════════╝' },
            { type: 'system', content: '' },
            { type: 'system', content: '[BOOT] Initializing quantum processors... [████████████████] 100%' },
            { type: 'system', content: '[BOOT] Neural network synchronization... [████████████████] 100%' },
            { type: 'system', content: '[BOOT] Encryption modules loaded... [████████████████] 100%' },
            { type: 'system', content: '[BOOT] Security protocols activated... [████████████████] 100%' },
            { type: 'system', content: '[BOOT] Memory banks verified... [████████████████] 100%' },
            { type: 'system', content: '' },
            { type: 'system', content: 'System Status: OPERATIONAL' },
            { type: 'system', content: 'Security Level: MAXIMUM' },
            { type: 'system', content: 'Neural Link: ESTABLISHED' },
            { type: 'system', content: 'Quantum State: COHERENT' },
            { type: 'system', content: '' },
            { type: 'system', content: 'Welcome, operator. Type "help" for available commands.' },
            { type: 'system', content: 'All operations are being monitored and logged.' }
        ];

        initialMessages.forEach(msg => this.addLine(msg));
    }

    handleKeyDown(e) {
        if (e.key === 'Enter') {
            this.executeCommand();
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            this.navigateHistory('up');
        } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            this.navigateHistory('down');
        }
    }

    navigateHistory(direction) {
        if (direction === 'up' && this.historyIndex < this.commandHistory.length - 1) {
            this.historyIndex++;
            this.commandInput.value = this.commandHistory[this.commandHistory.length - 1 - this.historyIndex] || '';
        } else if (direction === 'down' && this.historyIndex > -1) {
            this.historyIndex--;
            this.commandInput.value = this.historyIndex === -1 ? '' : this.commandHistory[this.commandHistory.length - 1 - this.historyIndex] || '';
        }
    }

    executeCommand() {
        const command = this.commandInput.value.trim();
        if (!command) return;

        this.addLine({ type: 'command', content: `${this.currentPath}$ ${command}` });
        this.commandHistory.push(command);
        this.historyIndex = -1;

        const result = this.processCommand(command);
        if (result) {
            if (Array.isArray(result)) {
                result.forEach(line => this.addLine(line));
            } else {
                this.addLine(result);
            }
        }

        this.commandInput.value = '';
        this.scrollToBottom();
    }

    processCommand(cmd) {
        const [command, ...args] = cmd.split(' ');
        
        const commands = {
            help: () => this.helpCommand(),
            clear: () => this.clearCommand(),
            ls: () => this.lsCommand(),
            pwd: () => this.pwdCommand(),
            whoami: () => this.whoamiCommand(),
            date: () => this.dateCommand(),
            neofetch: () => this.neofetchCommand(),
            matrix: () => this.matrixCommand(),
            hack: () => this.hackCommand(),
            status: () => this.statusCommand(),
            scan: () => this.scanCommand(),
            encrypt: () => this.encryptCommand(args),
            decode: () => this.decodeCommand(args),
            sysinfo: () => this.sysinfoCommand(),
            processes: () => this.processesCommand(),
            network: () => this.networkCommand(),
            logs: () => this.logsCommand(),
            monitor: () => this.monitorCommand()
        };

        if (commands[command]) {
            return commands[command]();
        } else {
            return { type: 'error', content: `Command not found: ${command}. Type 'help' for available commands.` };
        }
    }

    helpCommand() {
        return {
            type: 'output',
            content: `MORS TERMINAL COMMAND REFERENCE v2.1.4
╔═══════════════════════════════════════════════════════════════════╗
║                         AVAILABLE COMMANDS                        ║
╠═══════════════════════════════════════════════════════════════════╣
║ help         │ Display this command reference manual             ║
║ clear        │ Clear terminal screen and reset display buffer    ║
║ ls           │ List directory contents and file permissions      ║
║ pwd          │ Print current working directory path              ║
║ whoami       │ Display current user identity and clearance       ║
║ date         │ Show current date, time, and stardate            ║
║ neofetch     │ Comprehensive system information display          ║
║ matrix       │ Enter neural matrix interface mode               ║
║ hack         │ Initialize penetration testing protocols         ║
║ status       │ Display detailed system status report            ║
║ scan         │ Execute network vulnerability assessment          ║
║ encrypt      │ Encrypt message using quantum algorithms          ║
║ decode       │ Decode encrypted messages and data               ║
║ sysinfo      │ Show detailed hardware configuration              ║
║ processes    │ List active system processes                      ║
║ network      │ Display network configuration and status          ║
║ logs         │ Show recent system activity logs                  ║
║ monitor      │ Real-time system monitoring dashboard             ║
╚═══════════════════════════════════════════════════════════════════╝

Type any command followed by Enter to execute.
Use arrow keys to navigate command history.`
        };
    }

    clearCommand() {
        this.terminalContent.innerHTML = '';
        return null;
    }

    lsCommand() {
        return {
            type: 'output',
            content: `Directory listing for ${this.currentPath}
╔═══════════════════════════════════════════════════════════════════╗
║ MODE         │ SIZE    │ MODIFIED           │ NAME                ║
╠═══════════════════════════════════════════════════════════════════╣
║ drwxr-x---   │ 4096 B  │ 2024-11-15 23:42   │ classified/         ║
║ drwxr-xr-x   │ 4096 B  │ 2024-11-15 23:41   │ neural_net/         ║
║ drwxr-xr-x   │ 8192 B  │ 2024-11-15 23:40   │ quantum_core/       ║
║ drwx------   │ 2048 B  │ 2024-11-15 23:39   │ security/           ║
║ -rwxr-xr-x   │ 2048 B  │ 2024-11-15 23:40   │ quantum.exe         ║
║ -rw-------   │ 1024 B  │ 2024-11-15 23:39   │ encryption.key      ║
║ -rw-r--r--   │ 4096 B  │ 2024-11-15 23:38   │ system.log          ║
║ -rwxr-x---   │ 8192 B  │ 2024-11-15 23:37   │ neural_link.bin     ║
║ -rw-r--r--   │ 512 B   │ 2024-11-15 23:36   │ config.ini          ║
║ drwxr-xr-x   │ 16384 B │ 2024-11-15 23:35   │ archives/           ║
╚═══════════════════════════════════════════════════════════════════╝
Total: 10 items (6 files, 4 directories) │ 50.2 KB used`
        };
    }

    pwdCommand() {
        return { type: 'output', content: this.currentPath };
    }

    whoamiCommand() {
        return {
            type: 'output',
            content: `╔═══════════════════════════════════════════════════════════════════╗
║                        USER IDENTIFICATION                       ║
╠═══════════════════════════════════════════════════════════════════╣
║ Username:      mors_operator                                      ║
║ Full Name:     Quantum Neural Interface Operator                 ║
║ User ID:       0x4D4F5253                                        ║
║ Group ID:      quantum_ops                                       ║
║ Clearance:     ALPHA-7 (MAXIMUM)                                 ║
║ Neural Link:   ACTIVE - Channel 7.42 GHz                        ║
║ Last Login:    2024-11-15 23:30:17 from 192.168.1.100           ║
║ Session:       TTY001 - Secure Quantum Terminal                  ║
║ Privileges:    ROOT, ADMIN, NEURAL_ACCESS, QUANTUM_CONTROL       ║
║ Security:      Biometric + Neural Pattern Verified               ║
╚═══════════════════════════════════════════════════════════════════╝`
        };
    }

    dateCommand() {
        const now = new Date();
        const stardate = (Date.now() / 86400000 + 2440587.5).toFixed(2);
        return { type: 'output', content: `${now.toLocaleString()} | Stardate: ${stardate}` };
    }

    neofetchCommand() {
        return {
            type: 'output',
            content: `        ███╗   ███╗ ██████╗ ██████╗ ███████╗
        ████╗ ████║██╔═══██╗██╔══██╗██╔════╝
        ██╔████╔██║██║   ██║██████╔╝███████╗
        ██║╚██╔╝██║██║   ██║██╔══██╗╚════██║
        ██║ ╚═╝ ██║╚██████╔╝██║  ██║███████║
        ╚═╝     ╚═╝ ╚═════╝ ╚═╝  ╚═╝╚══════╝
        
OS: MORS-Linux v4.2.1
Kernel: Quantum-5.19.0-neural
CPU: Neural Processing Unit X9000 @ 4.2 THz
Memory: 64GB Quantum RAM
GPU: Holographic Renderer v3.0
Network: Quantum Encrypted Tunnel`
        };
    }

    matrixCommand() {
        return {
            type: 'matrix',
            content: 'Entering the matrix... Wake up, Neo.'
        };
    }

    hackCommand() {
        return [
            { type: 'hack', content: 'Initializing penetration testing suite...' },
            { type: 'output', content: 'Access granted... Bypassing security protocols...' },
            { type: 'output', content: '████████████████████ 100% Complete' }
        ];
    }

    statusCommand() {
        return {
            type: 'output',
            content: `╔══════════════════════════════════════╗
║           SYSTEM STATUS              ║
╠══════════════════════════════════════╣
║ Neural Network: ████████████ 97%    ║
║ Quantum Core:   ███████████▒ 89%    ║
║ Encryption:     ████████████ 100%   ║
║ Firewall:       ███████████▒ 91%    ║
║ Stealth Mode:   ████████████ ACTIVE ║
╚══════════════════════════════════════╝`
        };
    }

    scanCommand() {
        return [
            { type: 'scan', content: 'Initiating network vulnerability scan...' },
            { type: 'output', content: '192.168.1.1 - VULNERABLE' },
            { type: 'output', content: '10.0.0.1 - FIREWALL DETECTED' },
            { type: 'output', content: 'Scan complete. 2 targets identified.' }
        ];
    }

    encryptCommand(args) {
        const message = args.join(' ');
        if (!message) {
            return { type: 'error', content: 'Usage: encrypt <message>' };
        }
        const encrypted = btoa(message).split('').reverse().join('');
        return { type: 'output', content: `Message encrypted: ${encrypted}` };
    }

    decodeCommand(args) {
        const encrypted = args.join(' ');
        if (!encrypted) {
            return { type: 'error', content: 'Usage: decode <encrypted_message>' };
        }
        try {
            const decoded = atob(encrypted.split('').reverse().join(''));
            return { type: 'output', content: `Decoded message: ${decoded}` };
        } catch (e) {
            return { type: 'error', content: 'Invalid encrypted message' };
        }
    }

    sysinfoCommand() {
        return {
            type: 'output',
            content: `╔═══════════════════════════════════════════════════════════════════╗
║                    SYSTEM CONFIGURATION DETAILS                  ║
╠═══════════════════════════════════════════════════════════════════╣
║ Motherboard:   MORS QuantumBoard X9000-Pro                       ║
║ BIOS Version:  QuantumBIOS v4.2.1 (Neural Enhanced)              ║
║ CPU Cores:     16 Quantum Processing Units @ 4.2 THz each        ║
║ Cache:         L1: 64KB, L2: 2MB, L3: 64MB Quantum Cache         ║
║ Memory:        64GB DDR6 Quantum RAM @ 8400 MHz                  ║
║ Storage:       2TB NVMe Quantum SSD (Encrypted)                  ║
║ GPU:           MORS Holographic Renderer v3.0 - 24GB VRAM        ║
║ Network:       10Gbps Quantum Ethernet + Neural WiFi 8           ║
║ Audio:         Quantum Sound Matrix 7.2 Surround                 ║
║ Power:         1200W Quantum PSU (Efficiency: 99.7%)             ║
║ Cooling:       Liquid Quantum Cooling System                     ║
║ Sensors:       47 Temperature, 12 Voltage, 8 Current monitors    ║
╚═══════════════════════════════════════════════════════════════════╝`
        };
    }

    processesCommand() {
        return {
            type: 'output',
            content: `╔═══════════════════════════════════════════════════════════════════╗
║ PID    │ USER         │ CPU%  │ MEM%  │ COMMAND                    ║
╠═══════════════════════════════════════════════════════════════════╣
║ 1      │ root         │ 0.1   │ 0.2   │ /sbin/init                 ║
║ 237    │ mors_op      │ 15.3  │ 12.1  │ quantum_core.exe           ║
║ 451    │ neural       │ 8.7   │ 24.3  │ neural_link_daemon         ║
║ 672    │ mors_op      │ 2.1   │ 4.7   │ encryption_service         ║
║ 891    │ security     │ 1.8   │ 3.2   │ security_monitor           ║
║ 1024   │ mors_op      │ 45.2  │ 18.9  │ terminal_interface         ║
║ 1337   │ quantum      │ 23.4  │ 8.1   │ quantum_processor          ║
║ 1701   │ neural       │ 12.6  │ 15.7  │ pattern_recognition        ║
║ 2001   │ mors_op      │ 5.3   │ 2.8   │ log_analyzer               ║
║ 2049   │ security     │ 0.9   │ 1.4   │ firewall_daemon            ║
╚═══════════════════════════════════════════════════════════════════╝
System Load: 1.42, 1.38, 1.29 | Total Processes: 247 | Running: 89`
        };
    }

    networkCommand() {
        return {
            type: 'output',
            content: `╔═══════════════════════════════════════════════════════════════════╗
║                       NETWORK CONFIGURATION                      ║
╠═══════════════════════════════════════════════════════════════════╣
║ Interface: eth0 (Quantum Ethernet)                               ║
║   - IP Address:    192.168.1.100/24                             ║
║   - Gateway:       192.168.1.1                                  ║
║   - DNS:           8.8.8.8, 1.1.1.1                             ║
║   - MAC Address:   4D:4F:52:53:00:01                            ║
║   - Speed:         10 Gbps Full Duplex                          ║
║   - Status:        ACTIVE - Link Established                     ║
║                                                                   ║
║ Interface: wlan0 (Neural WiFi 8)                                 ║
║   - SSID:          MORS_QUANTUM_NET                              ║
║   - Signal:        -32 dBm (Excellent)                          ║
║   - Encryption:    WPA4-Quantum                                  ║
║   - Channel:       161 (5.8 GHz)                                ║
║   - Status:        STANDBY                                       ║
║                                                                   ║
║ Firewall:          ACTIVE - 247 rules loaded                     ║
║ VPN Status:        Connected to Quantum Secure Tunnel           ║
║ Bandwidth:         ↓ 847 Mbps / ↑ 234 Mbps                      ║
╚═══════════════════════════════════════════════════════════════════╝`
        };
    }

    logsCommand() {
        return {
            type: 'output',
            content: `╔═══════════════════════════════════════════════════════════════════╗
║                      RECENT SYSTEM ACTIVITY                      ║
╠═══════════════════════════════════════════════════════════════════╣
║ [23:45:12] SECURITY: Neural pattern authentication successful    ║
║ [23:44:58] QUANTUM:  Quantum coherence stabilized at 99.7%      ║
║ [23:44:45] NETWORK:  Secure tunnel established (256-bit)        ║
║ [23:44:31] SYSTEM:   Memory optimization completed (12.3% freed) ║
║ [23:44:17] NEURAL:   Pattern recognition algorithm updated       ║
║ [23:44:03] SECURITY: Intrusion detection scan completed - Clean  ║
║ [23:43:49] QUANTUM:  Processor thermal regulation engaged       ║
║ [23:43:35] SYSTEM:   Background process cleanup completed       ║
║ [23:43:21] NETWORK:  DNS cache refreshed (847 entries)          ║
║ [23:43:07] SECURITY: Firewall rules updated (3 new rules added) ║
║ [23:42:53] QUANTUM:  Error correction protocol executed         ║
║ [23:42:39] NEURAL:   Learning matrix synchronized                ║
║ [23:42:25] SYSTEM:   Temporary files cleaned (2.3 GB freed)     ║
║ [23:42:11] SECURITY: Biometric sensors calibrated               ║
║ [23:41:57] QUANTUM:  Entanglement verification completed        ║
╚═══════════════════════════════════════════════════════════════════╝`
        };
    }

    monitorCommand() {
        return {
            type: 'monitor',
            content: 'Real-time system monitoring activated'
        };
    }

    addLine(line) {
        const lineElement = document.createElement('div');
        lineElement.className = 'terminal-line';
        
        switch (line.type) {
            case 'system':
                lineElement.className += ' system-line';
                lineElement.innerHTML = `<span class="tag">[SYSTEM]</span> ${line.content}`;
                break;
            case 'command':
                lineElement.className += ' command-line';
                lineElement.textContent = line.content;
                break;
            case 'output':
                lineElement.className += ' output-line';
                lineElement.textContent = line.content;
                break;
            case 'error':
                lineElement.className += ' error-line';
                lineElement.innerHTML = `<span class="tag">[ERROR]</span> ${line.content}`;
                break;
            case 'matrix':
                lineElement.className += ' matrix-line';
                lineElement.innerHTML = `
                    <div>╔══════════════════════════════════════╗</div>
                    <div>║  ${line.content.padEnd(34)}  ║</div>
                    <div>╚══════════════════════════════════════╝</div>
                `;
                break;
            case 'hack':
                lineElement.className += ' hack-line';
                lineElement.innerHTML = `<span class="tag">[HACK]</span> ${line.content}`;
                break;
            case 'scan':
                lineElement.className += ' scan-line';
                lineElement.innerHTML = `<span class="tag">[SCAN]</span> ${line.content}`;
                break;
            case 'monitor':
                lineElement.className += ' monitor-line';
                lineElement.innerHTML = `
                    <div class="monitor-box">
                        <div class="monitor-title">║ REAL-TIME SYSTEM MONITOR ║</div>
                        <div class="monitor-content">
                            <div>
                                <div>CPU Usage: [████████░░] 83%</div>
                                <div>Memory:    [██████░░░░] 67%</div>
                                <div>Disk I/O:  [███░░░░░░░] 23%</div>
                                <div>Network:   [██████████] 94%</div>
                            </div>
                            <div>
                                <div>Quantum Coherence: 99.7%</div>
                                <div>Neural Activity:   89.2%</div>
                                <div>Security Level:    100%</div>
                                <div>System Temp:       42°C</div>
                            </div>
                        </div>
                        <div class="monitor-exit">Press Ctrl+C to exit monitor</div>
                    </div>
                `;
                break;
            default:
                lineElement.textContent = line.content;
        }
        
        this.terminalContent.appendChild(lineElement);
    }

    scrollToBottom() {
        this.terminalContent.scrollTop = this.terminalContent.scrollHeight;
    }
}

// Initialize terminal when page loads
document.addEventListener('DOMContentLoaded', () => {
    new MorsTerminal();
});