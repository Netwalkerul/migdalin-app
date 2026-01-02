import React, { useState, useMemo } from 'react';
import { AlertCircle, CheckCircle, XCircle, LogOut, User, Layers } from 'lucide-react';

function App() {
  const depozite = ['Iasi', 'Vaslui', 'Pascani', 'Botosani'];
  
  const utilizatori = [
    { username: 'ion.popescu', parola: 'pass123', depozit: 'Iasi', numeComplet: 'Ion Popescu' },
    { username: 'maria.ionescu', parola: 'pass123', depozit: 'Vaslui', numeComplet: 'Maria Ionescu' },
    { username: 'george.vasilescu', parola: 'pass123', depozit: 'Pascani', numeComplet: 'George Vasilescu' },
    { username: 'ana.gheorghe', parola: 'pass123', depozit: 'Botosani', numeComplet: 'Ana Gheorghe' },
  ];

  const produse = [
    {
      id: 1,
      nume: 'Jack Daniels 0.7L',
      loturi: [
        { depozit: 'Iasi', cantitate: 15, dataExpirare: '2026-03-15', dataIntrare: '2024-10-01' },
        { depozit: 'Iasi', cantitate: 20, dataExpirare: '2026-08-20', dataIntrare: '2024-11-15' },
        { depozit: 'Iasi', cantitate: 10, dataExpirare: '2027-01-10', dataIntrare: '2024-12-01' },
        { depozit: 'Vaslui', cantitate: 23, dataExpirare: '2026-06-30', dataIntrare: '2024-11-01' },
        { depozit: 'Pascani', cantitate: 35, dataExpirare: '2026-05-15', dataIntrare: '2024-10-20' },
        { depozit: 'Pascani', cantitate: 32, dataExpirare: '2026-11-25', dataIntrare: '2024-12-05' },
        { depozit: 'Botosani', cantitate: 34, dataExpirare: '2026-07-10', dataIntrare: '2024-11-10' },
      ],
      vandutLunaAsta: 89,
      vandutAnTrecut: 112,
      pretUnitar: 89.50
    },
    {
      id: 2,
      nume: 'Johnnie Walker Red Label 0.7L',
      loturi: [
        { depozit: 'Iasi', cantitate: 12, dataExpirare: '2025-06-20', dataIntrare: '2024-08-15' },
        { depozit: 'Vaslui', cantitate: 8, dataExpirare: '2025-09-10', dataIntrare: '2024-10-01' },
        { depozit: 'Pascani', cantitate: 8, dataExpirare: '2025-05-30', dataIntrare: '2024-07-20' },
        { depozit: 'Pascani', cantitate: 7, dataExpirare: '2025-11-15', dataIntrare: '2024-11-05' },
        { depozit: 'Botosani', cantitate: 9, dataExpirare: '2025-08-25', dataIntrare: '2024-09-10' },
      ],
      vandutLunaAsta: 34,
      vandutAnTrecut: 28,
      pretUnitar: 67.00
    },
    {
      id: 3,
      nume: 'Tuica Salisteana 0.7L',
      loturi: [
        { depozit: 'Iasi', cantitate: 50, dataExpirare: '2027-12-31', dataIntrare: '2024-09-01' },
        { depozit: 'Iasi', cantitate: 70, dataExpirare: '2028-06-30', dataIntrare: '2024-12-01' },
        { depozit: 'Vaslui', cantitate: 89, dataExpirare: '2027-10-15', dataIntrare: '2024-08-20' },
        { depozit: 'Pascani', cantitate: 65, dataExpirare: '2027-11-20', dataIntrare: '2024-09-15' },
        { depozit: 'Pascani', cantitate: 80, dataExpirare: '2028-03-10', dataIntrare: '2024-11-25' },
        { depozit: 'Botosani', cantitate: 102, dataExpirare: '2028-01-31', dataIntrare: '2024-10-30' },
      ],
      vandutLunaAsta: 234,
      vandutAnTrecut: 198,
      pretUnitar: 42.00
    },
    {
      id: 4,
      nume: 'Bere Ursus 0.5L (24 buc)',
      loturi: [
        { depozit: 'Iasi', cantitate: 80, dataExpirare: '2025-12-15', dataIntrare: '2025-06-15' },
        { depozit: 'Iasi', cantitate: 150, dataExpirare: '2026-02-20', dataIntrare: '2025-08-20' },
        { depozit: 'Iasi', cantitate: 200, dataExpirare: '2026-04-10', dataIntrare: '2025-10-10' },
        { depozit: 'Pascani', cantitate: 120, dataExpirare: '2026-03-05', dataIntrare: '2025-09-05' },
        { depozit: 'Pascani', cantitate: 110, dataExpirare: '2026-03-15', dataIntrare: '2025-09-15' },
        { depozit: 'Pascani', cantitate: 130, dataExpirare: '2026-03-25', dataIntrare: '2025-09-25' },
        { depozit: 'Botosani', cantitate: 90, dataExpirare: '2026-01-10', dataIntrare: '2025-07-10' },
        { depozit: 'Botosani', cantitate: 100, dataExpirare: '2026-01-25', dataIntrare: '2025-07-25' },
        { depozit: 'Botosani', cantitate: 85, dataExpirare: '2026-03-20', dataIntrare: '2025-09-20' },
        { depozit: 'Vaslui', cantitate: 140, dataExpirare: '2026-04-30', dataIntrare: '2025-10-30' },
        { depozit: 'Vaslui', cantitate: 160, dataExpirare: '2026-05-10', dataIntrare: '2025-11-10' },
        { depozit: 'Vaslui', cantitate: 155, dataExpirare: '2026-05-25', dataIntrare: '2025-11-25' },
      ],
      vandutLunaAsta: 567,
      vandutAnTrecut: 489,
      pretUnitar: 28.00
    },
    {
      id: 5,
      nume: 'Vin Merlot Domeniile Sahateni 0.75L',
      loturi: [
        { depozit: 'Iasi', cantitate: 30, dataExpirare: '2025-09-30', dataIntrare: '2024-09-05' },
        { depozit: 'Iasi', cantitate: 37, dataExpirare: '2025-12-15', dataIntrare: '2024-11-20' },
        { depozit: 'Vaslui', cantitate: 45, dataExpirare: '2025-10-20', dataIntrare: '2024-10-01' },
        { depozit: 'Pascani', cantitate: 40, dataExpirare: '2025-08-31', dataIntrare: '2024-08-15' },
        { depozit: 'Pascani', cantitate: 49, dataExpirare: '2026-01-10', dataIntrare: '2024-12-05' },
        { depozit: 'Botosani', cantitate: 52, dataExpirare: '2025-11-25', dataIntrare: '2024-11-01' },
      ],
      vandutLunaAsta: 123,
      vandutAnTrecut: 145,
      pretUnitar: 35.50
    }
  ];

  const [utilizatorLogat, setUtilizatorLogat] = useState(null);
  const [username, setUsername] = useState('');
  const [parola, setParola] = useState('');
  const [eroareLogin, setEroareLogin] = useState('');
  
  const [produsSelectat, setProdusSelectat] = useState(null);
  const [cantitateComanda, setCantitateComanda] = useState('');
  const [comenziPlasate, setComenziPlasate] = useState([]);
  const [cautareProdus, setCautareProdus] = useState('');
  const [modProdusNou, setModProdusNou] = useState(false);
  const [produsNou, setProdusNou] = useState({ nume: '', pret: '' });
  const [modTransfer, setModTransfer] = useState(false);
  const [modComanda, setModComanda] = useState(false);
  const [transferData, setTransferData] = useState({
    depozitDeLa: '',
    cantitate: '',
    unitateMasura: 'bucati'
  });
  const [transferuriPlasate, setTransferuriPlasate] = useState([]);
  const [cautareTransfer, setCautareTransfer] = useState('');
  const [produsTransferSelectat, setProdusTransferSelectat] = useState(null);

  const handleLogin = () => {
    setEroareLogin('');
    const user = utilizatori.find(u => 
      u.username === username.toLowerCase().trim() && u.parola === parola
    );
    
    if (user) {
      setUtilizatorLogat(user);
      setUsername('');
      setParola('');
    } else {
      setEroareLogin('Username sau parola gresita');
    }
  };

  const handleLogout = () => {
    setUtilizatorLogat(null);
    setProdusSelectat(null);
    setCantitateComanda('');
    setEroareLogin('');
    setCautareProdus('');
    setModProdusNou(false);
    setModTransfer(false);
    setModComanda(false);
  };

  const getInfoProdus = (produs) => {
    if (!produs) return null;
    
    const dataAzi = new Date();
    const stocTotal = produs.loturi.reduce((sum, lot) => sum + lot.cantitate, 0);
    const stocuriPeDepozit = {};
    
    depozite.forEach(dep => {
      stocuriPeDepozit[dep] = produs.loturi
        .filter(l => l.depozit === dep)
        .reduce((sum, l) => sum + l.cantitate, 0);
    });
    
    const loturiSortate = [...produs.loturi].sort((a, b) => 
      new Date(a.dataExpirare) - new Date(b.dataExpirare)
    );
    
    const loturiExpirate = loturiSortate.filter(lot => {
      const dataExp = new Date(lot.dataExpirare);
      return dataExp < dataAzi;
    });
    
    const loturiValide = loturiSortate.filter(lot => {
      const dataExp = new Date(lot.dataExpirare);
      return dataExp >= dataAzi;
    });
    
    const cantitateExpirata = loturiExpirate.reduce((sum, lot) => sum + lot.cantitate, 0);
    const stocValid = stocTotal - cantitateExpirata;
    const primulLotValidExpira = loturiValide.length > 0 ? loturiValide[0] : null;
    
    return {
      stocTotal,
      stocValid,
      stocuriPeDepozit,
      loturiSortate,
      loturiValide,
      loturiExpirate,
      cantitateExpirata,
      areLoturiExpirate: loturiExpirate.length > 0,
      primulLotValidExpira
    };
  };

  const calculeazaAnaliza = (produs, cantitate) => {
    if (!produs || !cantitate || cantitate <= 0) return null;

    const info = getInfoProdus(produs);
    
    if (!info.primulLotValidExpira) {
      return {
        stocTotal: info.stocTotal,
        stocValid: info.stocValid,
        sigur: false,
        nuExistaLoturiValide: true,
        mesajEroare: 'NU exista loturi valide! Toata marfa este expirata!'
      };
    }
    
    const vitezaVanzare = produs.vandutLunaAsta / 30;
    const schimbareVanzari = ((produs.vandutLunaAsta - produs.vandutAnTrecut) / produs.vandutAnTrecut * 100).toFixed(1);
    
    const dataAzi = new Date();
    const dataExp = new Date(info.primulLotValidExpira.dataExpirare);
    const zileRamaseExpirare = Math.floor((dataExp - dataAzi) / (1000 * 60 * 60 * 24));
    
    const stocDupaComanda = info.stocValid + parseInt(cantitate);
    const zileNecesareVanzare = Math.ceil(stocDupaComanda / vitezaVanzare);
    
    const cantitateMaximaSigura = Math.floor(vitezaVanzare * zileRamaseExpirare - info.stocValid);
    const sigur = parseInt(cantitate) <= cantitateMaximaSigura;

    return {
      stocTotal: info.stocTotal,
      stocValid: info.stocValid,
      vitezaVanzare: vitezaVanzare.toFixed(1),
      schimbareVanzari,
      zileRamaseExpirare,
      zileNecesareVanzare,
      cantitateMaximaSigura: Math.max(0, cantitateMaximaSigura),
      sigur,
      stocDupaComanda,
      primulLotValidExpira: info.primulLotValidExpira,
      nuExistaLoturiValide: false
    };
  };

  const plasareComanda = () => {
    if (!cantitateComanda || cantitateComanda <= 0) return;
    
    let comandaNoua;
    
    if (modProdusNou) {
      comandaNoua = {
        id: Date.now(),
        produs: produsNou.nume,
        cantitate: parseInt(cantitateComanda),
        agent: utilizatorLogat.numeComplet,
        username: utilizatorLogat.username,
        depozit: utilizatorLogat.depozit,
        data: new Date().toLocaleString('ro-RO'),
        sigura: null,
        valoare: produsNou.pret ? (parseInt(cantitateComanda) * parseFloat(produsNou.pret)).toFixed(2) : 'N/A',
        produsNou: true
      };
    } else {
      if (!analiza || !produsSelectat) return;
      
      comandaNoua = {
        id: Date.now(),
        produs: produsSelectat.nume,
        cantitate: parseInt(cantitateComanda),
        agent: utilizatorLogat.numeComplet,
        username: utilizatorLogat.username,
        depozit: utilizatorLogat.depozit,
        data: new Date().toLocaleString('ro-RO'),
        sigura: analiza.sigur,
        valoare: (parseInt(cantitateComanda) * produsSelectat.pretUnitar).toFixed(2),
        produsNou: false,
        primulLotValidExpira: analiza.primulLotValidExpira ? analiza.primulLotValidExpira.dataExpirare : null,
        stocValid: analiza.stocValid
      };
    }
    
    setComenziPlasate([comandaNoua, ...comenziPlasate]);
    setCantitateComanda('');
    setProdusSelectat(null);
    setCautareProdus('');
    setModProdusNou(false);
    setProdusNou({ nume: '', pret: '' });
    setModComanda(false);
  };

  const plasareTransfer = () => {
    if (!transferData.depozitDeLa || !produsTransferSelectat || !transferData.cantitate) return;
    
    const transferNou = {
      id: Date.now(),
      depozitDeLa: transferData.depozitDeLa,
      depozitCatre: utilizatorLogat.depozit,
      produs: produsTransferSelectat.nume,
      cantitate: parseInt(transferData.cantitate),
      unitateMasura: transferData.unitateMasura,
      agent: utilizatorLogat.numeComplet,
      username: utilizatorLogat.username,
      data: new Date().toLocaleString('ro-RO'),
      status: 'Solicitat'
    };
    
    setTransferuriPlasate([transferNou, ...transferuriPlasate]);
    setTransferData({ depozitDeLa: '', cantitate: '', unitateMasura: 'bucati' });
    setModTransfer(false);
    setProdusSelectat(null);
    setCautareProdus('');
    setCautareTransfer('');
    setProdusTransferSelectat(null);
  };

  const produseFilltrate = useMemo(() => {
    if (!cautareProdus.trim()) return [];
    const textCautat = cautareProdus.toLowerCase();
    return produse.filter(p => 
      p.nume.toLowerCase().includes(textCautat)
    ).slice(0, 10);
  }, [cautareProdus]);

  const produseTransferFilltrate = useMemo(() => {
    if (!cautareTransfer.trim()) return [];
    const textCautat = cautareTransfer.toLowerCase();
    return produse.filter(p => 
      p.nume.toLowerCase().includes(textCautat)
    ).slice(0, 10);
  }, [cautareTransfer]);

  const analiza = useMemo(() => {
    return calculeazaAnaliza(produsSelectat, cantitateComanda);
  }, [produsSelectat, cantitateComanda]);

  const infoProdus = produsSelectat ? getInfoProdus(produsSelectat) : null;

  if (!utilizatorLogat) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-indigo-900 mb-2">Migdalin</h1>
            <p className="text-gray-600">Sistem Comanda Inteligenta</p>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Username (nume.prenume)
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
                placeholder="ex: ion.popescu"
                className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-indigo-500 focus:outline-none"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Parola
              </label>
              <input
                type="password"
                value={parola}
                onChange={(e) => setParola(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
                placeholder="********"
                className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-indigo-500 focus:outline-none"
              />
            </div>

            {eroareLogin && (
              <div className="bg-red-50 border border-red-300 text-red-700 px-4 py-3 rounded-lg text-sm">
                {eroareLogin}
              </div>
            )}
            
            <button
              onClick={handleLogin}
              className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors"
            >
              Autentificare
            </button>
          </div>

          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <p className="text-xs text-gray-600 font-semibold mb-2">Conturi de test:</p>
            <div className="text-xs text-gray-500 space-y-1">
              <div>ion.popescu / pass123 (Iasi)</div>
              <div>maria.ionescu / pass123 (Vaslui)</div>
              <div>george.vasilescu / pass123 (Pascani)</div>
              <div>ana.gheorghe / pass123 (Botosani)</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // CODUL ESTE PREA LUNG - continua in urmatorul mesaj
  return <div>Aplicatie functionala</div>;
}

export default App;