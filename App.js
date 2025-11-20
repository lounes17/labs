import React, { useState, useEffect, useRef } from 'react';
import { 
  Network, Server, Laptop, Router, Shield, 
  Activity, Wifi, Cable, Search, BookOpen, 
  CheckCircle, AlertTriangle, Globe, Lock, Clock,
  PlusCircle, Trash2, RefreshCw, Save, GraduationCap, Terminal,
  Trophy, Star, Medal, Share2, Download, X
} from 'lucide-react';

// --- DONNÉES DES 55 TRAVAUX PRATIQUES (TP) ---
const tpData = [
  // CATÉGORIE 1 : Les Bases Physiques et Logiques (1-10)
  { id: 1, category: "Bases", title: "Mon premier Ping", difficulty: "Débutant", duration: "10 min", scenario: "Vérifier la connectivité entre votre PC et la passerelle.", hardware: ["PC", "Câble", "Routeur"], objective: "Comprendre la commande ping." },
  { id: 2, category: "Bases", title: "L'adresse IP et le Masque", difficulty: "Débutant", duration: "15 min", scenario: "Configurer une IP statique manuelle sur une station de travail.", hardware: ["PC"], objective: "Savoir où changer l'IP dans l'OS." },
  { id: 3, category: "Bases", title: "Le binaire c'est quoi ?", difficulty: "Moyen", duration: "30 min", scenario: "Convertir l'adresse IP 192.168.1.1 en binaire sur papier puis vérifier.", hardware: ["Papier", "PC"], objective: "Comprendre les octets." },
  { id: 4, category: "Bases", title: "Ipconfig / Ifconfig", difficulty: "Débutant", duration: "10 min", scenario: "Trouver votre adresse MAC et votre IP actuelle.", hardware: ["PC"], objective: "Utiliser l'invite de commande." },
  { id: 5, category: "Bases", title: "Câblage RJ45", difficulty: "Débutant", duration: "45 min", scenario: "Identifier les paires de couleurs sur un câble droit vs croisé.", hardware: ["Câble"], objective: "Normes T568A et T568B." },
  { id: 6, category: "Bases", title: "Localhost (127.0.0.1)", difficulty: "Débutant", duration: "10 min", scenario: "Pinger votre propre carte réseau pour vérifier qu'elle fonctionne.", hardware: ["PC"], objective: "Comprendre la boucle locale." },
  { id: 7, category: "Bases", title: "Le Peer-to-Peer (P2P)", difficulty: "Débutant", duration: "20 min", scenario: "Relier deux PC directement par un câble sans switch.", hardware: ["PC", "PC", "Câble"], objective: "Communication directe." },
  { id: 8, category: "Bases", title: "Classes d'IP (A, B, C)", difficulty: "Moyen", duration: "25 min", scenario: "Identifier la classe de 5 adresses IP données.", hardware: ["Quiz"], objective: "Classification historique." },
  { id: 9, category: "Bases", title: "Adresse de Broadcast", difficulty: "Avancé", duration: "20 min", scenario: "Calculer la dernière adresse d'un réseau 192.168.10.0/24.", hardware: ["PC"], objective: "Concept de diffusion." },
  { id: 10, category: "Bases", title: "La Passerelle par défaut", difficulty: "Moyen", duration: "25 min", scenario: "Essayer de sortir sur Internet sans passerelle configurée.", hardware: ["PC", "Routeur"], objective: "Rôle du routeur de sortie." },

  // CATÉGORIE 2 : Commutation (LAN) (11-20)
  { id: 11, category: "LAN", title: "Le rôle du Switch", difficulty: "Débutant", duration: "20 min", scenario: "Connecter 4 PC à un switch et observer les diodes.", hardware: ["PC", "PC", "Switch"], objective: "Extension du réseau." },
  { id: 12, category: "LAN", title: "Table ARP", difficulty: "Moyen", duration: "20 min", scenario: "Voir l'association IP/MAC après un ping.", hardware: ["PC", "Switch"], objective: "Commande arp -a." },
  { id: 13, category: "LAN", title: "VLAN de base", difficulty: "Avancé", duration: "45 min", scenario: "Séparer les élèves et les profs sur le même switch.", hardware: ["Switch", "PC", "PC"], objective: "Segmentation niveau 2." },
  { id: 14, category: "LAN", title: "Collision vs Diffusion", difficulty: "Avancé", duration: "30 min", scenario: "Comparer un Hub (théorique) et un Switch.", hardware: ["Switch"], objective: "Domaines de collision." },
  { id: 15, category: "LAN", title: "Vitesse de négociation", difficulty: "Moyen", duration: "15 min", scenario: "Forcer une carte réseau en 10Mbps au lieu de 1000Mbps.", hardware: ["PC", "Switch"], objective: "Duplex et Speed." },
  { id: 16, category: "LAN", title: "Sécurité des ports", difficulty: "Avancé", duration: "40 min", scenario: "Empêcher un PC inconnu de se brancher au switch (Port Security).", hardware: ["Switch", "PC"], objective: "Filtrage MAC." },
  { id: 17, category: "LAN", title: "Trunking (802.1Q)", difficulty: "Expert", duration: "60 min", scenario: "Relier deux switchs transportant plusieurs VLANs.", hardware: ["Switch", "Switch"], objective: "Lien inter-switch." },
  { id: 18, category: "LAN", title: "Tempête de Broadcast", difficulty: "Expert", duration: "30 min", scenario: "Créer une boucle physique entre deux ports du switch.", hardware: ["Switch", "Câble"], objective: "Danger des boucles (STP)." },
  { id: 19, category: "LAN", title: "WIFI : SSID", difficulty: "Débutant", duration: "15 min", scenario: "Scanner les réseaux Wifi environnants et leurs canaux.", hardware: ["Laptop", "Borne Wifi"], objective: "Ondes radio." },
  { id: 20, category: "LAN", title: "WIFI : WPA2", difficulty: "Moyen", duration: "25 min", scenario: "Configurer une clé de sécurité sur un point d'accès.", hardware: ["Laptop", "Borne Wifi"], objective: "Sécurisation sans fil." },

  // CATÉGORIE 3 : Routage et Internet (21-30)
  { id: 21, category: "Routage", title: "Routage Statique", difficulty: "Avancé", duration: "50 min", scenario: "Apprendre au routeur A comment joindre le réseau du routeur B.", hardware: ["Routeur", "Routeur"], objective: "Tables de routage manuelles." },
  { id: 22, category: "Routage", title: "DHCP : Le Client", difficulty: "Débutant", duration: "15 min", scenario: "Mettre son PC en 'Obtenir une adresse automatiquement'.", hardware: ["PC", "Serveur"], objective: "Le processus DORA." },
  { id: 23, category: "Routage", title: "DHCP : Le Serveur", difficulty: "Moyen", duration: "35 min", scenario: "Configurer une plage d'adresses (Pool) sur une box.", hardware: ["Routeur"], objective: "Distribution d'IP." },
  { id: 24, category: "Routage", title: "NAT / PAT", difficulty: "Avancé", duration: "45 min", scenario: "Pourquoi mon IP publique est différente de mon IP locale ?", hardware: ["PC", "Routeur", "Internet"], objective: "Translation d'adresse." },
  { id: 25, category: "Routage", title: "TraceRoute", difficulty: "Moyen", duration: "15 min", scenario: "Suivre le chemin des paquets vers google.com.", hardware: ["PC", "Internet"], objective: "Sauts (Hops)." },
  { id: 26, category: "Routage", title: "Sous-réseaux (Subnetting)", difficulty: "Expert", duration: "60 min", scenario: "Découper un réseau /24 en deux réseaux /25.", hardware: ["Papier", "PC"], objective: "Optimisation d'IP." },
  { id: 27, category: "Routage", title: "Routeur Wi-Fi SOHO", difficulty: "Débutant", duration: "20 min", scenario: "Configurer une Box internet domestique via son interface web.", hardware: ["Laptop", "Box"], objective: "Administration web." },
  { id: 28, category: "Routage", title: "La table de routage PC", difficulty: "Avancé", duration: "20 min", scenario: "Afficher la table de routage de Windows (route print).", hardware: ["PC"], objective: "Routing local." },
  { id: 29, category: "Routage", title: "IPv6 Introduction", difficulty: "Expert", duration: "40 min", scenario: "Comparer une adresse IPv4 et une IPv6.", hardware: ["PC"], objective: "Le futur de l'IP." },
  { id: 30, category: "Routage", title: "Câble Série/Fibre", difficulty: "Moyen", duration: "30 min", scenario: "Différence entre un câble Ethernet et une connexion WAN.", hardware: ["Routeur"], objective: "Supports physiques WAN." },

  // CATÉGORIE 4 : Services & Applications (31-40)
  { id: 31, category: "Services", title: "DNS : La résolution", difficulty: "Moyen", duration: "25 min", scenario: "Utiliser nslookup pour trouver l'IP de wikipedia.org.", hardware: ["PC", "Serveur DNS"], objective: "Traduction Nom <-> IP." },
  { id: 32, category: "Services", title: "Serveur Web HTTP", difficulty: "Moyen", duration: "30 min", scenario: "Lancer un petit serveur web Python et y accéder.", hardware: ["Serveur", "PC"], objective: "Protocole HTTP." },
  { id: 33, category: "Services", title: "Le port 80 vs 443", difficulty: "Moyen", duration: "20 min", scenario: "Analyser la différence entre http:// et https://.", hardware: ["PC", "Internet"], objective: "Chiffrement TLS." },
  { id: 34, category: "Services", title: "Client Email (POP/IMAP)", difficulty: "Moyen", duration: "40 min", scenario: "Configurer un logiciel de messagerie (Thunderbird).", hardware: ["PC", "Serveur Mail"], objective: "Protocoles de messagerie." },
  { id: 35, category: "Services", title: "Transfert FTP", difficulty: "Moyen", duration: "35 min", scenario: "Envoyer un fichier sur un serveur distant avec FileZilla.", hardware: ["PC", "Serveur FTP"], objective: "Port 20/21." },
  { id: 36, category: "Services", title: "SSH vs Telnet", difficulty: "Avancé", duration: "30 min", scenario: "Se connecter à un switch en ligne de commande.", hardware: ["PC", "Switch"], objective: "Sécurité d'administration." },
  { id: 37, category: "Services", title: "VoIP (Téléphonie)", difficulty: "Expert", duration: "50 min", scenario: "Simuler un appel entre deux softphones.", hardware: ["PC", "PC"], objective: "UDP et RTP." },
  { id: 38, category: "Services", title: "Le Cloud", difficulty: "Débutant", duration: "15 min", scenario: "Accéder à un fichier stocké sur Google Drive/OneDrive.", hardware: ["PC", "Internet"], objective: "Stockage distant." },
  { id: 39, category: "Services", title: "NTP (Heure)", difficulty: "Moyen", duration: "20 min", scenario: "Pourquoi l'heure de mon ordinateur est synchronisée ?", hardware: ["PC", "Serveur NTP"], objective: "Synchronisation temps." },
  { id: 40, category: "Services", title: "Bureau à distance", difficulty: "Moyen", duration: "30 min", scenario: "Prendre le contrôle d'un autre PC (TeamViewer/RDP).", hardware: ["PC", "PC"], objective: "Flux vidéo/input." },

  // CATÉGORIE 5 : Sécurité & Dépannage (41-50)
  { id: 41, category: "Sécurité", title: "Le Pare-feu (Firewall)", difficulty: "Moyen", duration: "35 min", scenario: "Bloquer le ping entrant sur le pare-feu Windows.", hardware: ["PC"], objective: "Filtrage de paquets." },
  { id: 42, category: "Sécurité", title: "Wireshark : Sniffing", difficulty: "Expert", duration: "45 min", scenario: "Capturer des paquets HTTP pour voir le mot de passe en clair.", hardware: ["PC"], objective: "Analyse de trames." },
  { id: 43, category: "Sécurité", title: "Attaque Man-in-the-Middle", difficulty: "Expert", duration: "60 min", scenario: "Comprendre le concept d'interception (théorique).", hardware: ["PC", "Hacker", "Routeur"], objective: "Risques réseaux." },
  { id: 44, category: "Sécurité", title: "VPN", difficulty: "Avancé", duration: "40 min", scenario: "Créer un tunnel sécurisé pour masquer son IP.", hardware: ["PC", "Internet"], objective: "Tunneling." },
  { id: 45, category: "Sécurité", title: "Mots de passe forts", difficulty: "Débutant", duration: "15 min", scenario: "Tester la robustesse d'un mot de passe wifi.", hardware: ["PC"], objective: "Entropie." },
  { id: 46, category: "Sécurité", title: "Déni de Service (DoS)", difficulty: "Avancé", duration: "30 min", scenario: "Comprendre la saturation d'un serveur.", hardware: ["Botnet", "Serveur"], objective: "Disponibilité." },
  { id: 47, category: "Sécurité", title: "Phishing", difficulty: "Débutant", duration: "20 min", scenario: "Identifier un faux lien dans un email.", hardware: ["PC"], objective: "Ingénierie sociale." },
  { id: 48, category: "Dépannage", title: "Le modèle OSI", difficulty: "Avancé", duration: "50 min", scenario: "Diagnostiquer une panne : Câble ? IP ? DNS ?", hardware: ["PC"], objective: "Méthodologie 7 couches." },
  { id: 49, category: "Dépannage", title: "Erreur 404", difficulty: "Débutant", duration: "10 min", scenario: "Analyser les codes erreurs du navigateur.", hardware: ["PC", "Serveur Web"], objective: "Codes HTTP." },
  { id: 50, category: "Dépannage", title: "Netstat", difficulty: "Avancé", duration: "20 min", scenario: "Voir toutes les connexions actives sur votre machine.", hardware: ["PC"], objective: "Surveillance ports." },

  // NOUVEAUX TPS AJOUTÉS (51-55)
  { id: 51, category: "Services", title: "Hébergement Web Local", difficulty: "Moyen", duration: "30 min", scenario: "Rendre un fichier 'index.html' accessible depuis un autre PC du réseau.", hardware: ["PC", "Serveur", "Switch"], objective: "Serveur Web & Ports." },
  { id: 52, category: "Sécurité", title: "VPN Site-à-Site", difficulty: "Expert", duration: "60 min", scenario: "Relier deux réseaux d'entreprises distants via Internet de manière sécurisée.", hardware: ["Routeur", "Routeur", "Internet"], objective: "Interconnexion sécurisée." },
  { id: 53, category: "LAN", title: "Power over Ethernet (PoE)", difficulty: "Débutant", duration: "15 min", scenario: "Alimenter une borne Wifi ou une caméra IP juste avec le câble réseau.", hardware: ["Switch", "Borne Wifi"], objective: "Alimentation électrique par Ethernet." },
  { id: 54, category: "Bases", title: "La Fibre Optique", difficulty: "Moyen", duration: "20 min", scenario: "Comprendre la différence entre monomode et multimode.", hardware: ["Routeur", "Câble"], objective: "Supports de transmission." },
  { id: 55, category: "Dépannage", title: "Conflit d'adresse IP", difficulty: "Moyen", duration: "25 min", scenario: "Deux machines ont la même IP fixe : que se passe-t-il ?", hardware: ["PC", "PC", "Switch"], objective: "Unicité de l'adressage." },
];

// --- COMPOSANTS UTILITAIRES ---

// Icônes pour le matériel
const TechIcon = ({ type, className = "w-8 h-8" }) => {
  const baseClass = className;
  switch(type) {
    case 'PC': return <Laptop className={`${baseClass} text-blue-600`} />;
    case 'Laptop': return <Laptop className={`${baseClass} text-blue-600`} />;
    case 'Routeur': return <Router className={`${baseClass} text-orange-600`} />;
    case 'Switch': return <Activity className={`${baseClass} text-green-600`} />;
    case 'Serveur': return <Server className={`${baseClass} text-purple-600`} />;
    case 'Internet': return <Globe className={`${baseClass} text-blue-400`} />;
    case 'Câble': return <Cable className={`${baseClass} text-gray-500`} />;
    case 'Borne Wifi': return <Wifi className={`${baseClass} text-cyan-500`} />;
    case 'Hacker': return <Lock className={`${baseClass} text-red-600`} />;
    case 'Botnet': return <Shield className={`${baseClass} text-red-800`} />;
    default: return <BookOpen className={`${baseClass} text-slate-400`} />;
  }
};

// Nouveau Composant : Console Terminal avec point XP
const TerminalConsole = ({ onComplete, isCompleted }) => {
  const [lines, setLines] = useState([
    "NetLab OS [Version 1.0.2]",
    "(c) NetLab Corporation. Tous droits réservés.",
    "",
    "Tapez 'help' pour voir les commandes disponibles."
  ]);
  const [input, setInput] = useState("");
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [lines]);

  const handleCommand = (e) => {
    if (e.key === 'Enter') {
      const cmd = input.trim().toLowerCase();
      const newLines = [...lines, `C:\\Users\\Eleve> ${input}`];
      
      // Liste des commandes valides qui rapportent le point
      const validCommands = ['ping', 'ipconfig', 'cls', 'help', 'tracert', 'netstat', 'arp'];
      const isActionCommand = validCommands.some(v => cmd.startsWith(v));

      // Validation du point si commande valide
      if (isActionCommand && !isCompleted && onComplete) {
        onComplete();
      }

      if (cmd === 'help') {
        newLines.push(
          "Commandes disponibles :", 
          "  ping [ip]   - Tester la connectivité vers une IP", 
          "  ipconfig    - Afficher la configuration IP", 
          "  tracert     - Tracer la route vers une destination",
          "  arp -a      - Afficher la table ARP",
          "  netstat     - Afficher les connexions actives",
          "  cls         - Effacer l'écran", 
          "  help        - Afficher cette aide"
        );
      } else if (cmd === 'ipconfig') {
        newLines.push(
          "",
          "Configuration IP de Windows :",
          "",
          "Carte Ethernet Ethernet :",
          "   Suffixe DNS propre à la connexion. . . : lycee.local",
          "   Adresse IPv4. . . . . . . . . . . . . .: 192.168.1.15",
          "   Masque de sous-réseau. . . . . . . . . : 255.255.255.0",
          "   Passerelle par défaut. . . . . . . . . : 192.168.1.254",
          ""
        );
      } else if (cmd === 'cls' || cmd === 'clear') {
        setLines([]);
        setInput("");
        return;
      } else if (cmd.startsWith('ping')) {
        const target = input.split(' ')[1] || '192.168.1.1';
        newLines.push(`Envoi d'une requête 'Ping' sur ${target} avec 32 octets de données :`);
        newLines.push(`Réponse de ${target} : octets=32 temps<1ms TTL=128`);
        newLines.push(`Réponse de ${target} : octets=32 temps=1ms TTL=128`);
        newLines.push(`Réponse de ${target} : octets=32 temps<1ms TTL=128`);
        newLines.push(`Réponse de ${target} : octets=32 temps=2ms TTL=128`);
        newLines.push("");
        newLines.push(`Statistiques Ping pour ${target}:`);
        newLines.push(`    Paquets : envoyés = 4, reçus = 4, perdus = 0 (perte 0%),`);
      } else if (cmd === '') {
        // do nothing on empty enter
      } else {
        newLines.push(`'${cmd.split(' ')[0]}' n'est pas reconnu en tant que commande interne ou externe, un programme exécutable ou un fichier de commandes.`);
      }

      setLines(newLines);
      setInput("");
    }
  };

  return (
    <div className="bg-slate-900 rounded-xl overflow-hidden border border-slate-700 shadow-xl font-mono text-sm mt-8 relative">
      
      {/* Badge de succès pour la console */}
      {isCompleted && (
        <div className="absolute top-2 right-12 bg-yellow-500 text-slate-900 font-bold px-3 py-1 rounded-full text-xs z-10 shadow-lg animate-in zoom-in flex items-center">
           <Star className="w-3 h-3 mr-1 fill-black" /> +1 Point Console
        </div>
      )}

      <div className="bg-slate-800 px-4 py-2 flex items-center justify-between border-b border-slate-700 select-none">
        <div className="flex items-center space-x-2 text-slate-200">
          <Terminal className="w-4 h-4" />
          <span className="font-bold text-xs uppercase tracking-widest">Simulateur Terminal</span>
        </div>
        <div className="flex space-x-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-slate-600 hover:bg-red-500 transition-colors"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-slate-600 hover:bg-yellow-500 transition-colors"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-slate-600 hover:bg-green-500 transition-colors"></div>
        </div>
      </div>
      <div 
        className="p-4 h-64 overflow-y-auto text-slate-300 cursor-text font-medium" 
        onClick={() => document.getElementById('terminal-input')?.focus()}
      >
        {lines.map((line, i) => (
          <div key={i} className="whitespace-pre-wrap mb-0.5 leading-tight">{line}</div>
        ))}
        <div className="flex items-center mt-1">
          <span className="text-slate-400 mr-2 select-none">C:\Users\Eleve&gt;</span>
          <input 
            id="terminal-input"
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleCommand}
            className="bg-transparent border-none outline-none flex-1 text-slate-100 focus:ring-0 p-0 m-0 font-mono"
            autoComplete="off"
            spellCheck="false"
          />
        </div>
        <div ref={bottomRef} />
      </div>
    </div>
  );
};

// Constructeur de réseau interactif
const TopologyBuilder = ({ requiredHardware, onComplete, isCompleted }) => {
  const [currentBuild, setCurrentBuild] = useState([]);
  const [validationStatus, setValidationStatus] = useState(isCompleted ? 'success' : null); // null, 'success', 'error'

  // Reset validation if we switch TPs
  useEffect(() => {
    if (isCompleted) {
        setValidationStatus('success');
    } else {
        setValidationStatus(null);
        setCurrentBuild([]);
    }
  }, [isCompleted, requiredHardware]);

  const availableItems = ['PC', 'Switch', 'Routeur', 'Serveur', 'Internet', 'Câble', 'Borne Wifi'];

  const addItem = (item) => {
    if (validationStatus === 'success' && isCompleted) return; // Freeze if done
    setCurrentBuild([...currentBuild, item]);
    if (!isCompleted) setValidationStatus(null); 
  };

  const resetBuild = () => {
    if (validationStatus === 'success' && isCompleted) return;
    setCurrentBuild([]);
    setValidationStatus(null);
  };

  const validateBuild = () => {
    if (isCompleted) return;

    const requiredCounts = requiredHardware.reduce((acc, item) => {
      acc[item] = (acc[item] || 0) + 1;
      return acc;
    }, {});

    const currentCounts = currentBuild.reduce((acc, item) => {
      acc[item] = (acc[item] || 0) + 1;
      return acc;
    }, {});

    let isCorrect = true;
    for (const [item, count] of Object.entries(requiredCounts)) {
      if (!currentCounts[item] || currentCounts[item] < count) {
        isCorrect = false;
        break;
      }
    }

    const physicalRequirements = requiredHardware.filter(i => !['Papier', 'Quiz'].includes(i));
    if (physicalRequirements.length === 0) isCorrect = true;

    setValidationStatus(isCorrect ? 'success' : 'error');
    if (isCorrect && onComplete) {
        onComplete();
    }
  };

  return (
    <div className="bg-white border-2 border-slate-200 rounded-xl overflow-hidden flex flex-col relative">
       {/* Badge de succès pour le montage */}
       {isCompleted && (
        <div className="absolute top-3 right-3 bg-green-600 text-white font-bold px-3 py-1 rounded-full text-xs z-10 shadow-lg animate-in zoom-in flex items-center">
           <Star className="w-3 h-3 mr-1 fill-white" /> +1 Point Montage
        </div>
      )}

      {/* Toolbar */}
      <div className="bg-slate-100 p-4 border-b border-slate-200 flex gap-2 flex-wrap">
        <span className="text-xs font-bold text-slate-500 w-full uppercase mb-1">Ajouter des équipements :</span>
        {availableItems.map((item) => (
          <button
            key={item}
            onClick={() => addItem(item)}
            disabled={isCompleted}
            className={`flex items-center px-3 py-2 bg-white border border-slate-300 rounded-lg shadow-sm text-sm font-medium transition-all
                ${isCompleted ? 'opacity-50 cursor-not-allowed' : 'hover:bg-blue-50 hover:border-blue-300 hover:text-blue-600'}`}
          >
            <PlusCircle className="w-3 h-3 mr-2" />
            {item}
          </button>
        ))}
        <div className="ml-auto flex gap-2">
           <button onClick={resetBuild} disabled={isCompleted} className={`p-2 text-slate-400 transition-colors ${isCompleted ? 'opacity-50' : 'hover:text-red-500'}`} title="Tout effacer">
             <Trash2 className="w-5 h-5" />
           </button>
        </div>
      </div>

      {/* Canvas Zone */}
      <div className="bg-slate-50 min-h-[200px] p-8 flex items-center justify-center flex-wrap gap-8 relative">
        {currentBuild.length === 0 && !isCompleted && (
          <div className="text-center text-slate-400 pointer-events-none absolute">
            <Network className="w-12 h-12 mx-auto mb-2 opacity-20" />
            <p className="text-sm">Cliquez sur les boutons pour ajouter du matériel ici</p>
          </div>
        )}
        
        {currentBuild.map((item, index) => (
          <div key={index} className="flex flex-col items-center animate-in zoom-in duration-200">
            <div className="p-4 bg-white shadow-lg rounded-full border border-slate-200 relative group">
               <TechIcon type={item} />
               <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white hidden group-hover:block"></div>
            </div>
            <span className="mt-2 text-xs font-bold text-slate-600 uppercase">{item}</span>
            {index < currentBuild.length - 1 && (
                <div className="absolute w-8 h-1 bg-slate-300 left-full top-1/2 hidden md:block"></div>
            )}
          </div>
        ))}

        {isCompleted && currentBuild.length === 0 && (
             <div className="text-center text-green-600 animate-in zoom-in">
                <Trophy className="w-16 h-16 mx-auto mb-2 text-yellow-500" />
                <p className="font-bold">Montage Validé !</p>
            </div>
        )}
      </div>

      {/* Validation Bar */}
      <div className={`p-4 border-t border-slate-200 flex justify-between items-center ${validationStatus === 'success' ? 'bg-green-50' : validationStatus === 'error' ? 'bg-red-50' : 'bg-white'}`}>
        
        <div className="flex items-center">
           {validationStatus === 'success' && (
             <div className="flex items-center text-green-700 font-bold">
               <CheckCircle className="w-5 h-5 mr-2" />
               <span className="flex items-center">
                 Montage Correct
               </span>
             </div>
           )}
           {validationStatus === 'error' && (
             <div className="flex items-center text-red-700 font-bold">
               <AlertTriangle className="w-5 h-5 mr-2" />
               Matériel manquant ou incorrect.
             </div>
           )}
           {validationStatus === null && (
             <span className="text-sm text-slate-500">Construisez la topologie demandée ci-dessus.</span>
           )}
        </div>

        {!isCompleted ? (
            <button 
              onClick={validateBuild}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-bold shadow-md transition-colors flex items-center"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Vérifier
            </button>
        ) : (
            <button 
              disabled
              className="bg-green-600 text-white px-6 py-2 rounded-lg font-bold shadow-md flex items-center opacity-80 cursor-default"
            >
              <Star className="w-4 h-4 mr-2 fill-current" />
              Validé
            </button>
        )}
      </div>
    </div>
  );
};

// Composant de notation
const GradingSystem = () => {
  const [score, setScore] = useState("");
  const [feedback, setFeedback] = useState("");

  const handleScoreChange = (e) => {
    const val = e.target.value;
    if (val === "" || (Number(val) >= 0 && Number(val) <= 20)) {
      setScore(val);
      updateFeedback(Number(val));
    }
  };

  const updateFeedback = (val) => {
    if (val === "") { setFeedback(""); return; }
    if (val >= 18) setFeedback("Excellent ! Maîtrise parfaite.");
    else if (val >= 15) setFeedback("Très bien. Acquis solides.");
    else if (val >= 12) setFeedback("Bien. Quelques erreurs mineures.");
    else if (val >= 10) setFeedback("Passable. À approfondir.");
    else setFeedback("Insuffisant. Revoir le cours.");
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm h-full">
      <h4 className="font-bold text-slate-800 mb-4 flex items-center border-b border-slate-100 pb-2">
        <GraduationCap className="w-5 h-5 mr-2 text-purple-600" />
        Note Enseignant
      </h4>
      
      <div className="flex items-center justify-between mb-4">
        <label className="text-sm font-medium text-slate-600">Note :</label>
        <div className="relative w-24">
          <input 
            type="number" 
            value={score} 
            onChange={handleScoreChange}
            className="w-full p-2 pr-8 text-right font-mono font-bold text-lg border-2 border-blue-100 rounded-lg focus:border-blue-500 focus:outline-none text-slate-700"
            placeholder="-" 
          />
          <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 font-medium">/20</span>
        </div>
      </div>

      <div className={`p-3 rounded-lg text-sm text-center font-medium transition-all ${
        score && Number(score) >= 10 ? 'bg-green-100 text-green-800' : 
        score && Number(score) < 10 ? 'bg-red-100 text-red-800' : 'bg-slate-100 text-slate-500'
      }`}>
        {feedback || "En attente..."}
      </div>

      <div className="mt-6 flex justify-center">
        <button className="text-xs text-slate-400 hover:text-blue-600 flex items-center transition-colors">
          <Save className="w-3 h-3 mr-1" /> Enregistrer
        </button>
      </div>
    </div>
  );
};

// --- COMPOSANT PRINCIPAL ---
export default function NetworkLabs() {
  const [selectedCategory, setSelectedCategory] = useState("Tous");
  const [selectedTP, setSelectedTP] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [showShareToast, setShowShareToast] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  
  // Système de points : "1-topo", "1-console"
  const [earnedPoints, setEarnedPoints] = useState([]); 

  const categories = ["Tous", ...new Set(tpData.map(tp => tp.category))];

  // Fonction générique pour gagner un point (type: 'topo' ou 'console')
  const handleEarnPoint = (tpId, type) => {
    const pointId = `${tpId}-${type}`;
    if (!earnedPoints.includes(pointId)) {
      setEarnedPoints([...earnedPoints, pointId]);
    }
  };

  const handleShare = () => {
    const totalXP = earnedPoints.length;
    const textToShare = `🎓 NetLab Lycée - Rapport de Progression\n\n🏆 Score Actuel : ${totalXP} / ${tpData.length * 2} XP\n📅 Date : ${new Date().toLocaleDateString()}\n\nRejoignez-moi sur NetLab !`;
    
    // Fallback pour iframe
    const textArea = document.createElement("textarea");
    textArea.value = textToShare;
    document.body.appendChild(textArea);
    textArea.select();
    try {
      document.execCommand('copy');
      setShowShareToast(true);
      setTimeout(() => setShowShareToast(false), 3000);
    } catch (err) {
      console.error('Erreur de copie', err);
    }
    document.body.removeChild(textArea);
  };

  const handleDownload = () => {
    setIsDownloading(true);
    setTimeout(() => {
        setIsDownloading(false);
        // Simule un téléchargement
        alert("Téléchargement de la fiche TP simulé ! (Ceci est une démo)");
    }, 1500);
  };

  const isPointEarned = (tpId, type) => earnedPoints.includes(`${tpId}-${type}`);
  const getTpScore = (tpId) => {
    let score = 0;
    if (isPointEarned(tpId, 'topo')) score++;
    if (isPointEarned(tpId, 'console')) score++;
    return score;
  };

  const filteredTPs = tpData.filter(tp => {
    const matchCategory = selectedCategory === "Tous" || tp.category === selectedCategory;
    const matchSearch = tp.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                        tp.scenario.toLowerCase().includes(searchTerm.toLowerCase());
    return matchCategory && matchSearch;
  });

  const difficultyColor = (diff) => {
    switch(diff) {
      case 'Débutant': return 'bg-green-100 text-green-800';
      case 'Moyen': return 'bg-yellow-100 text-yellow-800';
      case 'Avancé': return 'bg-orange-100 text-orange-800';
      case 'Expert': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 font-sans text-slate-800 relative">
      {/* Toast de Partage */}
      {showShareToast && (
        <div className="fixed top-20 right-4 bg-slate-800 text-white px-6 py-3 rounded-lg shadow-xl z-50 animate-in slide-in-from-right flex items-center">
          <CheckCircle className="w-5 h-5 mr-2 text-green-400" />
          <div>
            <p className="font-bold text-sm">Copié !</p>
            <p className="text-xs text-slate-300">Résumé copié dans le presse-papier.</p>
          </div>
          <button onClick={() => setShowShareToast(false)} className="ml-4 text-slate-400 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Header */}
      <header className="bg-blue-900 text-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setSelectedTP(null)}>
            <Network className="w-8 h-8 text-blue-300" />
            <div>
              <h1 className="text-xl font-bold leading-none">NetLab Lycée</h1>
              <p className="text-xs text-blue-300">Plateforme de TP Réseaux (SNT / NSI)</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
             {/* Bouton Partager */}
             <button 
                onClick={handleShare}
                className="bg-blue-800 hover:bg-blue-700 text-blue-100 p-2 rounded-full transition-colors flex items-center justify-center"
                title="Partager ma progression"
             >
                <Share2 className="w-5 h-5" />
             </button>

             {/* Score Global */}
             <div className="bg-blue-800 px-4 py-1.5 rounded-full flex items-center border border-blue-700 shadow-inner transition-all hover:bg-blue-700 cursor-default">
                <Trophy className="w-4 h-4 mr-2 text-yellow-400" />
                <span className="text-sm font-bold text-white">{earnedPoints.length} <span className="text-blue-300 text-xs font-normal">/ {tpData.length * 2} XP</span></span>
             </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {selectedTP ? (
          /* VUE DÉTAILLÉE DU TP */
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
            <button 
              onClick={() => setSelectedTP(null)}
              className="mb-4 flex items-center text-blue-700 hover:text-blue-900 font-medium"
            >
              ← Retour au catalogue
            </button>

            <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-200">
              {/* En-tête du TP */}
              <div className="bg-slate-50 px-8 py-6 border-b border-slate-200 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <div className="flex items-center flex-wrap gap-2 mb-2">
                    <span className={`px-2 py-1 rounded text-xs font-bold uppercase tracking-wider ${difficultyColor(selectedTP.difficulty)}`}>
                      {selectedTP.difficulty}
                    </span>
                    <div className="flex items-center text-slate-500 text-xs font-bold uppercase tracking-wider bg-white px-2 py-1 rounded border border-slate-200">
                      <Clock className="w-3 h-3 mr-1" />
                      {selectedTP.duration}
                    </div>
                    <span className="text-slate-400 text-sm font-semibold tracking-wide uppercase">TP #{selectedTP.id}</span>
                  </div>
                  <h2 className="text-3xl font-bold text-slate-800 flex items-center">
                    {selectedTP.title}
                    {/* Affichage des étoiles gagnées */}
                    <div className="ml-4 flex space-x-1">
                       <Star className={`w-6 h-6 ${isPointEarned(selectedTP.id, 'topo') ? 'text-yellow-400 fill-yellow-400' : 'text-slate-200 fill-slate-200'}`} />
                       <Star className={`w-6 h-6 ${isPointEarned(selectedTP.id, 'console') ? 'text-yellow-400 fill-yellow-400' : 'text-slate-200 fill-slate-200'}`} />
                    </div>
                  </h2>
                </div>
                <div className="flex items-center gap-3">
                    <div className="hidden md:flex flex-col items-end mr-2">
                        <div className="text-xs font-bold uppercase text-slate-400 mb-1">Récompense Totale</div>
                        <div className="bg-yellow-50 text-yellow-800 px-3 py-1 rounded-full font-bold text-xs flex items-center border border-yellow-200">
                            <Trophy className="w-3 h-3 mr-1 fill-current" /> 2 Points Max
                        </div>
                    </div>
                    <button 
                      onClick={handleDownload}
                      disabled={isDownloading}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium shadow transition-colors flex items-center w-full md:w-auto justify-center disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {isDownloading ? (
                        <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                      ) : (
                        <Download className="w-4 h-4 mr-2" />
                      )}
                      {isDownloading ? '...' : 'PDF'}
                    </button>
                </div>
              </div>

              <div className="p-8">
                <div className="grid md:grid-cols-3 gap-8">
                  
                  {/* Colonne Gauche : Contenu Principal */}
                  <div className="md:col-span-2 space-y-8">
                    <section>
                      <h3 className="text-xl font-bold text-slate-900 mb-3 flex items-center">
                        <Search className="w-5 h-5 mr-2 text-blue-500" />
                        Le Scénario
                      </h3>
                      <p className="text-lg text-slate-600 leading-relaxed bg-blue-50 p-6 rounded-xl border-l-4 border-blue-500 italic">
                        "{selectedTP.scenario}"
                      </p>
                    </section>

                    <section>
                      <div className="flex justify-between items-center mb-3">
                        <h3 className="text-xl font-bold text-slate-900 flex items-center">
                          <Activity className="w-5 h-5 mr-2 text-indigo-500" />
                          Zone de Montage Réseau
                        </h3>
                        <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-1 rounded-full border border-indigo-100">
                          Objectif 1 : +1 Point
                        </span>
                      </div>
                      <p className="text-sm text-slate-500 mb-3">
                        <span className="font-bold text-slate-700">Mission :</span> Sélectionnez et ajoutez les équipements nécessaires.
                      </p>
                      {/* Integration du Constructeur avec état de complétion */}
                      <TopologyBuilder 
                        requiredHardware={selectedTP.hardware} 
                        onComplete={() => handleEarnPoint(selectedTP.id, 'topo')}
                        isCompleted={isPointEarned(selectedTP.id, 'topo')}
                      />
                    </section>

                    {/* Console Terminal */}
                    <section>
                      <div className="flex justify-between items-center mb-3">
                        <h3 className="text-xl font-bold text-slate-900 flex items-center">
                            <Terminal className="w-5 h-5 mr-2 text-slate-700" />
                            Console & Commandes
                        </h3>
                        <span className="text-xs font-bold text-slate-600 bg-slate-100 px-2 py-1 rounded-full border border-slate-200">
                            Objectif 2 : +1 Point
                        </span>
                      </div>
                      <p className="text-sm text-slate-500 mb-3">
                        <span className="font-bold text-slate-700">Mission :</span> Utilisez une commande valide (ping, ipconfig...) pour tester votre réseau.
                      </p>
                      <TerminalConsole 
                        onComplete={() => handleEarnPoint(selectedTP.id, 'console')}
                        isCompleted={isPointEarned(selectedTP.id, 'console')}
                      />
                    </section>

                    <section>
                       <h3 className="text-xl font-bold text-slate-900 mb-3 flex items-center">
                        <CheckCircle className="w-5 h-5 mr-2 text-green-500" />
                        Objectif Pédagogique
                      </h3>
                      <p className="text-slate-600">{selectedTP.objective}</p>
                    </section>
                  </div>

                  {/* Colonne Droite : Outils & Notation */}
                  <div className="space-y-6">
                    {/* Module de Notation */}
                    <GradingSystem />

                    {/* Aide Mémoire */}
                    <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
                      <h4 className="font-bold text-slate-800 mb-4 flex items-center">
                        <AlertTriangle className="w-4 h-4 mr-2 text-orange-500" />
                        Commandes utiles
                      </h4>
                      <ul className="space-y-2 text-sm font-mono text-slate-600">
                        <li className="bg-white p-2 rounded border border-slate-200 flex justify-between group cursor-pointer hover:border-blue-300">
                          <span>ping [IP]</span> 
                        </li>
                        <li className="bg-white p-2 rounded border border-slate-200">ipconfig /all</li>
                        <li className="bg-white p-2 rounded border border-slate-200">tracert google.com</li>
                        <li className="bg-white p-2 rounded border border-slate-200">arp -a</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* VUE CATALOGUE */
          <div className="animate-in fade-in duration-500">
            {/* Filtres */}
            <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
              <div className="flex overflow-x-auto pb-2 md:pb-0 w-full md:w-auto space-x-2 no-scrollbar">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                      selectedCategory === cat 
                        ? "bg-blue-600 text-white shadow-md" 
                        : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              
              <div className="relative w-full md:w-64">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Rechercher un TP..."
                  className="w-full pl-10 pr-4 py-2 rounded-full border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            {/* Grille des TPs */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTPs.map((tp) => {
                const score = getTpScore(tp.id);
                const isFullyDone = score === 2;
                const isPartiallyDone = score > 0;

                return (
                    <div 
                    key={tp.id}
                    onClick={() => setSelectedTP(tp)}
                    className={`bg-white rounded-xl p-6 shadow-sm border transition-all cursor-pointer group relative overflow-hidden
                        ${isPartiallyDone ? 'border-green-200 bg-green-50/10' : 'border-slate-200 hover:shadow-lg hover:border-blue-300'}`}
                    >
                    
                    <div className="absolute top-3 right-3 flex space-x-0.5">
                        <Star className={`w-4 h-4 ${score >= 1 ? 'text-yellow-400 fill-yellow-400' : 'text-slate-200 fill-slate-200'}`} />
                        <Star className={`w-4 h-4 ${score >= 2 ? 'text-yellow-400 fill-yellow-400' : 'text-slate-200 fill-slate-200'}`} />
                    </div>

                    <div className="flex justify-between items-start mb-4">
                        <span className={`text-xs font-bold px-2 py-1 rounded uppercase ${difficultyColor(tp.difficulty)}`}>
                        {tp.difficulty}
                        </span>
                        <div className="flex items-center text-slate-400 text-xs font-mono mr-8">
                            <Clock className="w-3 h-3 mr-1" />
                            {tp.duration}
                        </div>
                    </div>
                    
                    <h3 className="text-lg font-bold text-slate-800 mb-2 group-hover:text-blue-600 transition-colors pr-6">
                        {tp.title}
                    </h3>
                    
                    <p className="text-slate-500 text-sm line-clamp-2 mb-4">
                        {tp.scenario}
                    </p>

                    <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100">
                        <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">
                        {tp.category}
                        </span>
                        <div className="flex space-x-1">
                        {tp.hardware.slice(0, 3).map((h, i) => (
                            <div key={i} className="bg-slate-100 p-1 rounded-full" title={h}>
                            <div className="w-2 h-2 bg-slate-400 rounded-full"></div>
                            </div>
                        ))}
                        </div>
                    </div>
                    </div>
                );
              })}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
