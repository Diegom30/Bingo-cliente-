import { useEffect, useMemo, useState } from "react";

function PlayerInvitationList() {
  const [roomId, setRoomId] = useState<string>('');
  const [cardsInput, setCardsInput] = useState<string>('');
  const [baseUrl, setBaseUrl] = useState<string>('');
  const [copySuccess, setCopySuccess] = useState<boolean>(false);

  useEffect(() => {
    const storedRoom = localStorage.getItem('roomId');
    if (storedRoom) setRoomId(storedRoom);
    setBaseUrl(window.location.origin);
  }, []);

  const parsedCards = useMemo(() => {
    return cardsInput
      .split(',')
      .map(c => parseInt(c.trim()))
      .filter(num => !isNaN(num));
  }, [cardsInput]);

  const invitationLink = useMemo(() => {
    if (!roomId || parsedCards.length === 0) return '';
    const cardsJson = JSON.stringify(parsedCards);
    return `${baseUrl}?roomId=${roomId}&cards=${encodeURIComponent(cardsJson)}`;
  }, [roomId, parsedCards, baseUrl]);

  const handleGenerateLink = async () => {
    if (!invitationLink) return;

    try {
      await navigator.clipboard.writeText(invitationLink);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 3000);
    } catch (err) {
      console.error("Error al copiar:", err);
    }
  };

  return (
    <div className="max-w-80 space-y-4">


      <label className="text-sm font-medium block">
        Cartones asignados (separados por comas):
      </label>
      <input
        type="text"
        placeholder="Ej: 15,16,17"
        value={cardsInput}
        onChange={(e) => setCardsInput(e.target.value)}
        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
      />

      <button
        onClick={handleGenerateLink}
        disabled={!invitationLink}
        className={`px-4 py-2 text-white rounded-md transition ${
          invitationLink
            ? 'bg-blue-600 hover:bg-blue-700'
            : 'bg-gray-300 cursor-not-allowed'
        }`}
      >
        Generar Link
      </button>

      {invitationLink && (
        <div className="w-80">
          <p className="text-xs break-words text-gray-700 my-4">{invitationLink}</p>
          {copySuccess && (
            <p className="text-green-600 text-sm font-medium">✔️ Link copiado al portapapeles</p>
          )}
        </div>
      )}
    </div>
  );
}

export default PlayerInvitationList;
