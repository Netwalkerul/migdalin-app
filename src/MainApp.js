import React from 'react';
import { AlertCircle, CheckCircle, XCircle, Layers } from 'lucide-react';

export const MainApp = ({ 
  utilizatorLogat, 
  produsSelectat, 
  setProdusSelectat,
  cantitateComanda,
  setCantitateComanda,
  cautareProdus,
  setCautareProdus,
  modProdusNou,
  setModProdusNou,
  modTransfer,
  setModTransfer,
  modComanda,
  setModComanda,
  produse,
  depozite,
  getInfoProdus,
  produseFilltrate,
  produseTransferFilltrate,
  cautareTransfer,
  setCautareTransfer,
  produsTransferSelectat,
  setProdusTransferSelectat,
  transferData,
  setTransferData,
  plasareTransfer,
  analiza,
  infoProdus,
  plasareComanda,
  produsNou,
  setProdusNou,
  comenziPlasate,
  transferuriPlasate,
  handleLogout
}) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold text-indigo-900 mb-2">Migdalin</h1>
              <p className="text-gray-600">Sistem Inteligent - FEFO</p>
            </div>
            <div className="text-right">
              <div className="flex items-center gap-2 text-indigo-700 font-semibold mb-1">
                {utilizatorLogat.numeComplet}
              </div>
              <div className="text-sm text-gray-600 mb-2">
                Punct de lucru: <span className="font-semibold">{utilizatorLogat.depozit}</span>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 text-sm text-red-600 hover:text-red-700"
              >
                Deconectare
              </button>
            </div>
          </div>
        </div>

        {/* Search Section */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">1. Cauta sau adauga produs</h2>
          
          <div className="mb-4">
            <input
              type="text"
              value={cautareProdus}
              onChange={(e) => {
                setCautareProdus(e.target.value);
                setProdusSelectat(null);
                setModProdusNou(false);
              }}
              placeholder="Cauta produs..."
              className="w-full p-3 border-2 border-gray-300 rounded-lg text-lg focus:border-indigo-500 focus:outline-none"
            />
          </div>

          {cautareProdus.trim() && (
            <>
              {produseFilltrate.length > 0 && (
                <div className="mb-4">
                  <p className="text-sm text-gray-600 mb-2">Produse gasite ({produseFilltrate.length}):</p>
                  <div className="grid gap-2 max-h-80 overflow-y-auto">
                    {produseFilltrate.map(p => {
                      const info = getInfoProdus(p);
                      return (
                        <button
                          key={p.id}
                          onClick={() => {
                            setProdusSelectat(p);
                            setModProdusNou(false);
                            setCantitateComanda('');
                          }}
                          className={`p-3 rounded-lg border-2 text-left transition-all ${
                            produsSelectat?.id === p.id
                              ? 'border-indigo-500 bg-indigo-50'
                              : 'border-gray-200 hover:border-indigo-300'
                          }`}
                        >
                          <div className="font-semibold text-gray-800">{p.nume}</div>
                          <div className="text-sm text-gray-600 mt-1">
                            Stoc: {info.stocTotal} buc | Pret: {p.pretUnitar} lei | {info.loturiSortate.length} loturi
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {!modProdusNou && (
                <div className="border-t-2 border-gray-200 pt-4">
                  <button
                    onClick={() => {
                      setModProdusNou(true);
                      setProdusSelectat(null);
                      setProdusNou({ nume: cautareProdus, pret: '' });
                    }}
                    className="w-full p-3 border-2 border-dashed border-indigo-400 rounded-lg text-indigo-600 font-semibold hover:bg-indigo-50 transition-all"
                  >
                    + Comanda produs NOU
                  </button>
                </div>
              )}
            </>
          )}
        </div>

        {/* Rest of the app - too long, will be split */}
        <div className="text-center text-gray-600 p-8">
          Aplicatie Migdalin - Versiune functionala
        </div>
      </div>
    </div>
  );
};