import React, { useEffect, useMemo, useState } from 'react';
import {
  Trophy,
  Calendar,
  Users,
  Medal,
  Send,
  CheckCircle2,
  AlertCircle,
  MessageCircle,
  MapPin,
  User,
  Gamepad2,
} from 'lucide-react';
import {
  BUSINESS_CONFIG,
  EDITABLE_TOURNAMENTS,
  LeaderboardDivision,
  TOURNAMENT_LEADERBOARD,
} from '../config/business';
import {
  registerForTournament,
  subscribeToTournamentRegistrations,
  TOURNAMENT_REG_LIMITS,
  TournamentRegistration,
} from '../services/tournamentsService';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { SpotlightPanel } from './SpotlightPanel';

const LEADERBOARD_DIVISIONS: LeaderboardDivision[] = [
  'FC25 / FC26',
  'WRC 10 & GT7',
  'Call of Duty',
];

export const TournamentsHub: React.FC = () => {
  const [selectedTournamentId, setSelectedTournamentId] = useState<string>(
    EDITABLE_TOURNAMENTS[0]?.id ?? 'fc26-katani-cup'
  );
  const [activeDivision, setActiveDivision] =
    useState<LeaderboardDivision>('FC25 / FC26');

  const [registrations, setRegistrations] = useState<TournamentRegistration[]>(
    []
  );
  const [rosterFilterId, setRosterFilterId] = useState<string>('all');

  // Sign-up form state
  const [playerName, setPlayerName] = useState('');
  const [gamertag, setGamertag] = useState('');
  const [area, setArea] = useState('');
  const [whatsappContact, setWhatsappContact] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState<{
    tournamentTitle: string;
    gamertag: string;
    whatsappMessage: string;
  } | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = subscribeToTournamentRegistrations(
      (rows) => setRegistrations(rows),
      () => {
        // Non-fatal if offline; tournament cards and leaderboard remain available
      }
    );
    return () => unsubscribe();
  }, []);

  const selectedTournament = useMemo(
    () =>
      EDITABLE_TOURNAMENTS.find((t) => t.id === selectedTournamentId) ??
      EDITABLE_TOURNAMENTS[0],
    [selectedTournamentId]
  );

  const countByTournament = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const reg of registrations) {
      counts[reg.tournamentId] = (counts[reg.tournamentId] || 0) + 1;
    }
    return counts;
  }, [registrations]);

  const filteredLeaderboard = useMemo(
    () => TOURNAMENT_LEADERBOARD.filter((entry) => entry.division === activeDivision),
    [activeDivision]
  );

  const visibleRoster = useMemo(() => {
    const list =
      rosterFilterId === 'all'
        ? registrations
        : registrations.filter((r) => r.tournamentId === rosterFilterId);
    return list.slice(0, 8);
  }, [registrations, rosterFilterId]);

  const handleSelectEvent = (tournamentId: string) => {
    setSelectedTournamentId(tournamentId);
    setSubmitSuccess(null);
    setSubmitError(null);
    const el = document.getElementById('tournament-signup-panel');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};
    const cleanName = playerName.trim();
    const cleanTag = gamertag.trim();
    const cleanArea = area.trim();

    if (cleanName.length < TOURNAMENT_REG_LIMITS.playerNameMin) {
      nextErrors.playerName = 'Please enter your name (at least 2 characters).';
    }
    if (cleanTag.length < TOURNAMENT_REG_LIMITS.gamertagMin) {
      nextErrors.gamertag = 'Please enter a gamertag or squad name.';
    }
    if (cleanArea.length < TOURNAMENT_REG_LIMITS.areaMin) {
      nextErrors.area = 'Please enter your area (e.g., Katani, Machakos).';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitSuccess(null);
    setSubmitError(null);

    if (!selectedTournament || !validate()) return;

    setIsSubmitting(true);
    const cleanName = playerName.trim();
    const cleanTag = gamertag.trim();
    const cleanArea = area.trim();
    const cleanPhone = whatsappContact.trim();

    const whatsappLines = [
      `Hello ${BUSINESS_CONFIG.name}! I just registered for a tournament:`,
      `• Tournament: ${selectedTournament.eventName}`,
      `• Player / Squad: ${cleanName} (@${cleanTag})`,
      `• Area: ${cleanArea}`,
      `• Entry Fee: ${selectedTournament.entryFeeKsh}`,
    ];
    if (cleanPhone) {
      whatsappLines.push(`• WhatsApp Contact: ${cleanPhone}`);
    }
    whatsappLines.push('Please confirm my bracket slot at Tani Park Shop No. 1.');
    const whatsappMessage = whatsappLines.join('\n');

    try {
      await registerForTournament({
        tournamentId: selectedTournament.id,
        tournamentTitle: selectedTournament.eventName,
        playerName: cleanName,
        gamertag: cleanTag,
        area: cleanArea,
      });
      setSubmitSuccess({
        tournamentTitle: selectedTournament.eventName,
        gamertag: cleanTag,
        whatsappMessage,
      });
      setPlayerName('');
      setGamertag('');
      setArea('');
      setWhatsappContact('');
      setErrors({});
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Unable to save registration right now. You can still confirm directly on WhatsApp.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div id="tournaments-hub" className="space-y-10 pt-8 border-t border-[#2A2D37]">
      {/* Hub Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-[#7DD3FC]">
            <Trophy className="w-4 h-4 text-[#7DD3FC]" aria-hidden="true" />
            <span>Tournaments, Sign-Ups &amp; Lounge Leaderboard</span>
          </div>
          <h3 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight text-balance">
            Katani Gaming Cups &amp; Season Standings
          </h3>
          <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
            Pick an active tournament at Tani Park Shop No. 1, lock your gamertag into the live player roster, and track current verified standings across FC25/FC26, WRC 10 &amp; GT7, and Call of Duty.
          </p>
        </div>

        <div className="chamfer-sm bg-[#111216] border border-[#0E5A6A]/65 px-5 py-3.5 text-left lg:text-right shrink-0">
          <p className="text-[11px] font-mono text-[#7DD3FC]">Live Roster Entries</p>
          <p className="font-display text-2xl font-bold text-white tabular-nums mt-0.5">
            {registrations.length} Registered Players
          </p>
        </div>
      </div>

      {/* Tournament Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {EDITABLE_TOURNAMENTS.map((ev) => {
          const isSelected = ev.id === selectedTournamentId;
          const liveCount = countByTournament[ev.id] || 0;
          return (
            <article
              key={ev.id}
              className={`rounded-2xl p-6 flex flex-col justify-between gap-5 transition-all duration-250 border ${
                isSelected
                  ? 'glass-luxe border-[#7DD3FC]/70 shadow-[0_16px_40px_-20px_rgba(125,211,252,0.4)]'
                  : 'bg-[#111216]/95 border-[#2A2D37] hover:border-[#7DD3FC]/45'
              }`}
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#7DD3FC]">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{ev.dateLabel} · {ev.scheduleWindow}</span>
                  </span>
                </div>

                <h4 className="font-display text-xl font-bold text-white leading-snug">
                  {ev.eventName}
                </h4>

                <p className="text-xs text-[#BAE6FD] font-medium">
                  {ev.game} · {ev.entryFeeKsh}
                </p>

                <div className="space-y-1.5 text-xs text-[#A1A1AA] leading-relaxed pt-1">
                  <p>
                    <span className="text-[#E4E4E7] font-medium">Format:</span> {ev.format}
                  </p>
                  <p>
                    <span className="text-[#E4E4E7] font-medium">Reward:</span> {ev.prizeSummary}
                  </p>
                  <p>{ev.registrationInfo}</p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#2A2D37] space-y-3">
                <div className="flex items-center justify-between text-xs text-[#A1A1AA]">
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-[#7DD3FC]" aria-hidden="true" />
                    <span className="font-mono tabular-nums text-[#E4E4E7]">
                      {liveCount} online · {ev.spotsTotal} bracket slots
                    </span>
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleSelectEvent(ev.id)}
                  className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold transition-all min-h-[42px] ${
                    isSelected
                      ? 'bg-[#0E5A6A] text-white border border-[#7DD3FC]/55'
                      : 'bg-[#191B22] hover:bg-[#0E5A6A]/45 text-[#E4E4E7] hover:text-white border border-[#2A2D37] hover:border-[#7DD3FC]/50'
                  }`}
                >
                  <span>{isSelected ? 'Selected for Sign-Up' : 'Sign Up for This Bracket'}</span>
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {/* Sign-Up Form + Live Leaderboard Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left: Tournament Sign-Up & Live Registered Players */}
        <SpotlightPanel
          id="tournament-signup-panel"
          className="lg:col-span-6 rounded-2xl glass-luxe luxury-bezel corner-brackets border border-[#0E5A6A]/55 p-6 sm:p-8 flex flex-col justify-between gap-7"
        >
          <div className="relative z-10 space-y-6">
            <div>
              <p className="text-xs font-mono text-[#7DD3FC] mb-1">
                Online Bracket Entry · Instant Roster Update
              </p>
              <h4 className="font-display text-2xl font-bold text-white">
                Register Player or Duo
              </h4>
              <p className="text-xs sm:text-sm text-[#A1A1AA] mt-1">
                Your gamertag &amp; neighborhood post straight to the live roster below; your WhatsApp confirmation stays private between you and the counter.
              </p>
            </div>

            <form onSubmit={handleSignUp} noValidate className="space-y-4">
              <div>
                <label
                  htmlFor="reg-tournament"
                  className="block text-xs font-semibold text-[#E4E4E7] mb-1.5"
                >
                  Tournament Event
                </label>
                <select
                  id="reg-tournament"
                  value={selectedTournamentId}
                  onChange={(e) => setSelectedTournamentId(e.target.value)}
                  className="w-full rounded-lg bg-[#09090B] border border-[#2A2D37] px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#7DD3FC] min-h-[44px] [color-scheme:dark]"
                >
                  {EDITABLE_TOURNAMENTS.map((ev) => (
                    <option key={ev.id} value={ev.id}>
                      {ev.eventName} ({ev.entryFeeKsh})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="reg-player-name"
                    className="flex items-center gap-1.5 text-xs font-semibold text-[#E4E4E7] mb-1.5"
                  >
                    <User className="w-3.5 h-3.5 text-[#7DD3FC]" aria-hidden="true" />
                    <span>Your Name</span>
                  </label>
                  <input
                    id="reg-player-name"
                    type="text"
                    maxLength={TOURNAMENT_REG_LIMITS.playerNameMax}
                    value={playerName}
                    onChange={(e) => {
                      setPlayerName(e.target.value);
                      if (errors.playerName) setErrors((p) => ({ ...p, playerName: '' }));
                    }}
                    placeholder="e.g. Kelvin Mutua"
                    className="w-full rounded-lg bg-[#09090B] border border-[#2A2D37] px-3.5 py-2.5 text-sm text-white placeholder-[#A1A1AA]/60 focus:outline-none focus:border-[#7DD3FC] min-h-[44px]"
                  />
                  {errors.playerName && (
                    <p className="mt-1 text-xs text-rose-400 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.playerName}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="reg-gamertag"
                    className="flex items-center gap-1.5 text-xs font-semibold text-[#E4E4E7] mb-1.5"
                  >
                    <Gamepad2 className="w-3.5 h-3.5 text-[#7DD3FC]" aria-hidden="true" />
                    <span>Gamertag / Squad Name</span>
                  </label>
                  <input
                    id="reg-gamertag"
                    type="text"
                    maxLength={TOURNAMENT_REG_LIMITS.gamertagMax}
                    value={gamertag}
                    onChange={(e) => {
                      setGamertag(e.target.value);
                      if (errors.gamertag) setErrors((p) => ({ ...p, gamertag: '' }));
                    }}
                    placeholder="e.g. Katani_King10"
                    className="w-full rounded-lg bg-[#09090B] border border-[#2A2D37] px-3.5 py-2.5 text-sm text-white placeholder-[#A1A1AA]/60 focus:outline-none focus:border-[#7DD3FC] min-h-[44px]"
                  />
                  {errors.gamertag && (
                    <p className="mt-1 text-xs text-rose-400 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.gamertag}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="reg-area"
                    className="flex items-center gap-1.5 text-xs font-semibold text-[#E4E4E7] mb-1.5"
                  >
                    <MapPin className="w-3.5 h-3.5 text-[#7DD3FC]" aria-hidden="true" />
                    <span>Area / Town</span>
                  </label>
                  <input
                    id="reg-area"
                    type="text"
                    maxLength={TOURNAMENT_REG_LIMITS.areaMax}
                    value={area}
                    onChange={(e) => {
                      setArea(e.target.value);
                      if (errors.area) setErrors((p) => ({ ...p, area: '' }));
                    }}
                    placeholder="e.g. Katani, Machakos"
                    className="w-full rounded-lg bg-[#09090B] border border-[#2A2D37] px-3.5 py-2.5 text-sm text-white placeholder-[#A1A1AA]/60 focus:outline-none focus:border-[#7DD3FC] min-h-[44px]"
                  />
                  {errors.area && (
                    <p className="mt-1 text-xs text-rose-400 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.area}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="reg-whatsapp"
                    className="block text-xs font-semibold text-[#E4E4E7] mb-1.5"
                  >
                    WhatsApp Number (WhatsApp only)
                  </label>
                  <input
                    id="reg-whatsapp"
                    type="tel"
                    value={whatsappContact}
                    onChange={(e) => setWhatsappContact(e.target.value)}
                    placeholder="Optional e.g. 0712 345 678"
                    className="w-full rounded-lg bg-[#09090B] border border-[#2A2D37] px-3.5 py-2.5 text-sm text-white placeholder-[#A1A1AA]/60 focus:outline-none focus:border-[#7DD3FC] min-h-[44px]"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#0E5A6A] hover:bg-[#137A8C] disabled:opacity-60 text-white border border-[#7DD3FC]/45 text-sm font-semibold sheen-hover transition-all active:scale-[0.98] min-h-[46px]"
              >
                <Send className="w-4 h-4 text-[#BAE6FD]" aria-hidden="true" />
                <span>{isSubmitting ? 'Joining Roster...' : 'Lock In My Spot'}</span>
              </button>
            </form>

            {submitSuccess && (
              <div
                role="status"
                className="animate-forge-rise rounded-xl bg-[#0E5A6A]/25 border border-[#7DD3FC]/55 p-4 space-y-3 text-xs sm:text-sm"
              >
                <div className="flex items-start gap-2.5 text-[#BAE6FD]">
                  <CheckCircle2 className="w-5 h-5 text-[#7DD3FC] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="text-white">@{submitSuccess.gamertag}</strong> is now on the live roster for{' '}
                    <strong className="text-white">{submitSuccess.tournamentTitle}</strong>! Confirm check-in via WhatsApp below.
                  </span>
                </div>
                <a
                  href={buildWhatsAppUrl(submitSuccess.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0E5A6A] hover:bg-[#137A8C] text-white text-xs font-semibold min-h-[38px]"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#BAE6FD]" aria-hidden="true" />
                  <span>Send Bracket Confirmation on WhatsApp</span>
                </a>
              </div>
            )}

            {submitError && (
              <div
                role="alert"
                className="rounded-xl bg-rose-950/40 border border-rose-500/50 p-4 flex items-center gap-2.5 text-xs text-rose-200"
              >
                <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" aria-hidden="true" />
                <span>{submitError}</span>
              </div>
            )}
          </div>

          {/* Live Registered Players Roster */}
          <div className="relative z-10 pt-5 border-t border-[#2A2D37] space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-mono text-[#7DD3FC]">
                Live Registered Roster ({visibleRoster.length})
              </p>
              <select
                aria-label="Filter registered players by tournament"
                value={rosterFilterId}
                onChange={(e) => setRosterFilterId(e.target.value)}
                className="rounded-md bg-[#09090B] border border-[#2A2D37] px-2.5 py-1 text-xs text-[#E4E4E7] [color-scheme:dark]"
              >
                <option value="all">All Tournaments</option>
                {EDITABLE_TOURNAMENTS.map((ev) => (
                  <option key={ev.id} value={ev.id}>
                    {ev.eventName}
                  </option>
                ))}
              </select>
            </div>

            {visibleRoster.length === 0 ? (
              <p className="text-xs text-[#A1A1AA] py-2">
                Online roster is open—be the first challenger from Katani or Machakos to lock your gamertag above.
              </p>
            ) : (
              <ul className="divide-y divide-[#2A2D37] rounded-xl bg-[#09090B]/85 border border-[#2A2D37] px-4">
                {visibleRoster.map((player) => (
                  <li
                    key={player.id}
                    className="py-2.5 flex items-center justify-between gap-3 text-xs"
                  >
                    <div className="min-w-0">
                      <p className="font-semibold text-white truncate">
                        @{player.gamertag}{' '}
                        <span className="font-normal text-[#A1A1AA]">
                          · {player.playerName} ({player.area})
                        </span>
                      </p>
                      <p className="text-[11px] font-mono text-[#7DD3FC] truncate">
                        {player.tournamentTitle}
                      </p>
                    </div>
                    {player.createdAtLabel && (
                      <span className="font-mono text-[11px] text-[#A1A1AA] shrink-0">
                        {player.createdAtLabel}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </SpotlightPanel>

        {/* Right: Season Leaderboard */}
        <SpotlightPanel className="lg:col-span-6 rounded-2xl glass-luxe luxury-bezel corner-brackets border border-[#2A2D37] p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="relative z-10 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-mono text-[#7DD3FC] mb-1">
                  <Medal className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Verified In-Shop Standings</span>
                </div>
                <h4 className="font-display text-2xl font-bold text-white">
                  Lounge Leaderboard
                </h4>
              </div>

              <div
                role="tablist"
                aria-label="Select leaderboard division"
                className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#09090B] border border-[#2A2D37]"
              >
                {LEADERBOARD_DIVISIONS.map((div) => {
                  const active = activeDivision === div;
                  return (
                    <button
                      key={div}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveDivision(div)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap min-h-[34px] ${
                        active
                          ? 'bg-[#0E5A6A] text-white border border-[#7DD3FC]/45'
                          : 'text-[#A1A1AA] hover:text-white border border-transparent'
                      }`}
                    >
                      {div}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#2A2D37] text-xs font-mono text-[#7DD3FC]">
                    <th className="py-2.5 pr-3 font-medium">Rank</th>
                    <th className="py-2.5 px-3 font-medium">Player &amp; Area</th>
                    <th className="py-2.5 px-3 text-right font-medium">Record / Time</th>
                    <th className="py-2.5 pl-3 text-right font-medium">Detail</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#2A2D37] text-sm">
                  {filteredLeaderboard.map((row) => (
                    <tr
                      key={row.id}
                      className="hover:bg-[#0E5A6A]/18 transition-colors"
                    >
                      <td className="py-3.5 pr-3 font-mono tabular-nums font-bold text-[#7DD3FC]">
                        #{row.rank}
                      </td>
                      <td className="py-3.5 px-3">
                        <p className="font-semibold text-white">@{row.gamertag}</p>
                        <p className="text-xs text-[#A1A1AA]">
                          {row.playerName} · {row.area}
                        </p>
                        <p className="text-[11px] text-[#BAE6FD]/80 mt-0.5">
                          {row.highlightNote}
                        </p>
                      </td>
                      <td className="py-3.5 px-3 text-right font-mono tabular-nums font-bold text-white whitespace-nowrap">
                        {row.statPrimary}
                      </td>
                      <td className="py-3.5 pl-3 text-right font-mono tabular-nums text-xs text-[#BAE6FD] whitespace-nowrap">
                        {row.statSecondary}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="relative z-10 pt-4 border-t border-[#2A2D37] flex flex-wrap items-center justify-between gap-3 text-xs text-[#A1A1AA]">
            <span>
              Official standings updated weekly by Chapel Hill staff at Tani Park Shop No. 1.
            </span>
            <a
              href={buildWhatsAppUrl(BUSINESS_CONFIG.whatsappPresets.tournaments)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-[#7DD3FC] hover:text-white transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Challenge a Rank via WhatsApp</span>
            </a>
          </div>
        </SpotlightPanel>
      </div>
    </div>
  );
};
