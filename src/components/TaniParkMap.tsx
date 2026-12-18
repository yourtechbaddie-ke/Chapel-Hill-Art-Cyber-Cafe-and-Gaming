import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  APIProvider,
  APILoadingStatus,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { Compass, ExternalLink, MapPin, RotateCcw, Satellite, Map as MapIcon } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';

interface ResolvedPlace {
  id?: string;
  displayName: string;
  formattedAddress: string;
  location: google.maps.LatLngLiteral;
}

const MAPS_API_KEY = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined)?.trim() ?? '';

// Broad Katani area anchor while the live Places API lookup resolves Tani Park
const KATANI_AREA_START: google.maps.LatLngLiteral = {
  lat: -1.353,
  lng: 36.968,
};

interface MapViewportContentProps {
  mapType: 'roadmap' | 'hybrid';
  onPlaceResolved: (place: ResolvedPlace | null) => void;
  recenterSignal: number;
}

const MapViewportContent: React.FC<MapViewportContentProps> = ({
  mapType,
  onPlaceResolved,
  recenterSignal,
}) => {
  const map = useMap();
  const placesLib = useMapsLibrary('places');
  const [markerRef, marker] = useAdvancedMarkerRef();

  const [resolvedPlace, setResolvedPlace] = useState<ResolvedPlace | null>(null);
  const [infoWindowOpen, setInfoWindowOpen] = useState(false);
  const [lookupError, setLookupError] = useState<string | null>(null);

  const lastQueryKeyRef = useRef<string | null>(null);
  const onPlaceResolvedRef = useRef(onPlaceResolved);
  onPlaceResolvedRef.current = onPlaceResolved;

  useEffect(() => {
    if (!map) return;
    map.setMapTypeId(mapType);
  }, [map, mapType]);

  const focusPlaceOnMap = useCallback(
    (place: ResolvedPlace) => {
      if (!map) return;
      map.panTo(place.location);
      map.setZoom(17);
      setInfoWindowOpen(true);
    },
    [map]
  );

  useEffect(() => {
    if (recenterSignal > 0 && resolvedPlace) {
      focusPlaceOnMap(resolvedPlace);
    }
  }, [recenterSignal, resolvedPlace, focusPlaceOnMap]);

  useEffect(() => {
    if (!map || !placesLib) return;
    const queryKey = 'Tani Park, Katani, Machakos, Kenya';
    if (lastQueryKeyRef.current === queryKey) return;
    lastQueryKeyRef.current = queryKey;

    let cancelled = false;

    const resolveTaniPark = async () => {
      try {
        setLookupError(null);
        const queries = [
          'Tani Park, Katani, Machakos, Kenya',
          'Tani Park, Katani Road, Kenya',
        ];

        let matchedPlace: google.maps.places.Place | null = null;

        for (const textQuery of queries) {
          const response = await placesLib.Place.searchByText({
            textQuery,
            fields: ['id', 'displayName', 'formattedAddress', 'location', 'viewport'],
            language: 'en',
            region: 'KE',
            maxResultCount: 3,
          });

          if (response.places && response.places.length > 0) {
            const preferred =
              response.places.find((p) =>
                (p.displayName ?? '').toLowerCase().includes('tani')
              ) ?? response.places[0];
            if (preferred?.location) {
              matchedPlace = preferred;
              break;
            }
          }
        }

        if (cancelled) return;

        if (!matchedPlace || !matchedPlace.location) {
          setLookupError('Could not pinpoint Tani Park via Google Places search.');
          onPlaceResolvedRef.current(null);
          return;
        }

        const nextPlace: ResolvedPlace = {
          id: matchedPlace.id,
          displayName: matchedPlace.displayName || 'Tani Park, Katani',
          formattedAddress:
            matchedPlace.formattedAddress || 'Katani, Machakos County, Kenya',
          location: {
            lat: matchedPlace.location.lat(),
            lng: matchedPlace.location.lng(),
          },
        };

        setResolvedPlace(nextPlace);
        onPlaceResolvedRef.current(nextPlace);
        map.panTo(nextPlace.location);
        map.setZoom(17);
        setInfoWindowOpen(true);
      } catch (err: unknown) {
        if (cancelled) return;
        const msg = err instanceof Error ? err.message : String(err);
        if (msg.includes('RESOURCE_EXHAUSTED') || msg.includes('429')) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setLookupError('Unable to resolve Tani Park location right now.');
      }
    };

    void resolveTaniPark();

    return () => {
      cancelled = true;
    };
  }, [map, placesLib]);

  const handleMarkerClick = useCallback(() => {
    setInfoWindowOpen((prev) => !prev);
  }, []);

  if (!resolvedPlace) {
    if (!lookupError) return null;
    return (
      <InfoWindow position={KATANI_AREA_START} maxWidth={260}>
        <div className="p-1 text-slate-900 space-y-1 font-sans">
          <p className="text-xs font-bold text-[#0E5A6A] uppercase tracking-wide">
            {BUSINESS_CONFIG.name}
          </p>
          <p className="text-xs text-slate-600">{lookupError}</p>
        </div>
      </InfoWindow>
    );
  }

  const googleMapsPlaceUrl = resolvedPlace.id
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        resolvedPlace.displayName
      )}&query_place_id=${encodeURIComponent(resolvedPlace.id)}`
    : `https://www.google.com/maps/search/?api=1&query=${resolvedPlace.location.lat},${resolvedPlace.location.lng}`;

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={resolvedPlace.location}
        title={`${BUSINESS_CONFIG.name} — ${resolvedPlace.displayName}`}
        onClick={handleMarkerClick}
      >
        <Pin
          background="#0E5A6A"
          borderColor="#7DD3FC"
          glyphColor="#BAE6FD"
          scale={1.3}
        />
      </AdvancedMarker>

      {infoWindowOpen && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={270}
          onCloseClick={() => setInfoWindowOpen(false)}
        >
          <div className="p-1 text-slate-900 space-y-1.5 font-sans">
            <p className="text-xs font-bold text-[#0E5A6A] uppercase tracking-wide">
              {BUSINESS_CONFIG.name}
            </p>
            <p className="text-sm font-semibold text-slate-900">
              {BUSINESS_CONFIG.address.line1} · {resolvedPlace.displayName}
            </p>
            <p className="text-xs text-slate-600 leading-snug">
              {resolvedPlace.formattedAddress}
            </p>
            <a
              href={googleMapsPlaceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#0E5A6A] hover:underline pt-1"
            >
              <span>Directions in Google Maps</span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
          </div>
        </InfoWindow>
      )}
    </>
  );
};

interface InteractiveMapBodyProps {
  mapType: 'roadmap' | 'hybrid';
  onPlaceResolved: (place: ResolvedPlace | null) => void;
  recenterSignal: number;
}

const InteractiveMapBody: React.FC<InteractiveMapBodyProps> = ({
  mapType,
  onPlaceResolved,
  recenterSignal,
}) => {
  const status = useApiLoadingStatus();

  if (status === APILoadingStatus.FAILED || status === APILoadingStatus.AUTH_FAILURE) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#09090B] space-y-3">
        <MapPin className="w-8 h-8 text-[#7DD3FC]" aria-hidden="true" />
        <p className="text-sm font-semibold text-white">
          Interactive map could not be loaded right now.
        </p>
        <p className="text-xs text-[#A1A1AA] max-w-md">
          Use the button above to open Tani Park, Katani directly in Google Maps for live directions.
        </p>
      </div>
    );
  }

  return (
    <GoogleMap
      defaultCenter={KATANI_AREA_START}
      defaultZoom={16}
      mapId="DEMO_MAP_ID"
      gestureHandling="greedy"
      mapTypeControl={false}
      streetViewControl
      fullscreenControl
      zoomControl
      internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
      style={{ width: '100%', height: '100%' }}
    >
      <MapViewportContent
        mapType={mapType}
        onPlaceResolved={onPlaceResolved}
        recenterSignal={recenterSignal}
      />
    </GoogleMap>
  );
};

export const TaniParkMap: React.FC = () => {
  const [mapType, setMapType] = useState<'roadmap' | 'hybrid'>('hybrid');
  const [resolvedPlace, setResolvedPlace] = useState<ResolvedPlace | null>(null);
  const [recenterSignal, setRecenterSignal] = useState(0);

  const directMapsUrl = resolvedPlace?.id
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        resolvedPlace.displayName
      )}&query_place_id=${encodeURIComponent(resolvedPlace.id)}`
    : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        'Tani Park, Katani, Machakos, Kenya'
      )}`;

  return (
    <div className="rounded-2xl glass-luxe luxury-bezel corner-brackets border border-[#2A2D37] overflow-hidden">
      <div className="relative z-10 p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#2A2D37]">
        <div>
          <p className="text-xs font-mono text-[#7DD3FC] mb-1">
            Pinned Location · Katani, Machakos
          </p>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
            Find Us at {BUSINESS_CONFIG.address.line1}, Katani
          </h2>
          <p className="text-xs sm:text-sm text-[#A1A1AA] mt-1">
            {resolvedPlace
              ? `${resolvedPlace.displayName} — ${resolvedPlace.formattedAddress}`
              : BUSINESS_CONFIG.address.full}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Map / Satellite View Switcher */}
          <div
            role="group"
            aria-label="Map view mode"
            className="inline-flex items-center p-1 rounded-lg bg-[#09090B] border border-[#2A2D37]"
          >
            <button
              type="button"
              onClick={() => setMapType('hybrid')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors min-h-[34px] ${
                mapType === 'hybrid'
                  ? 'bg-[#0E5A6A] text-white border border-[#7DD3FC]/45'
                  : 'text-[#A1A1AA] hover:text-white border border-transparent'
              }`}
            >
              <Satellite className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Satellite</span>
            </button>
            <button
              type="button"
              onClick={() => setMapType('roadmap')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors min-h-[34px] ${
                mapType === 'roadmap'
                  ? 'bg-[#0E5A6A] text-white border border-[#7DD3FC]/45'
                  : 'text-[#A1A1AA] hover:text-white border border-transparent'
              }`}
            >
              <MapIcon className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Street Map</span>
            </button>
          </div>

          {resolvedPlace && (
            <button
              type="button"
              onClick={() => setRecenterSignal((s) => s + 1)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#191B22] hover:bg-[#0E5A6A]/45 text-xs font-semibold text-[#E4E4E7] hover:text-white border border-[#2A2D37] hover:border-[#7DD3FC]/55 transition-colors min-h-[40px]"
            >
              <RotateCcw className="w-3.5 h-3.5 text-[#7DD3FC]" aria-hidden="true" />
              <span>Recenter Pin</span>
            </button>
          )}

          <a
            href={directMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0E5A6A] hover:bg-[#137A8C] text-white border border-[#7DD3FC]/45 sheen-hover text-xs font-semibold transition-colors min-h-[40px]"
          >
            <Compass className="w-3.5 h-3.5 text-[#BAE6FD]" aria-hidden="true" />
            <span>Open in Google Maps</span>
            <ExternalLink className="w-3.5 h-3.5 text-[#BAE6FD]" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Explicit sized container prevents 0x0 collapse */}
      <div className="relative z-10 w-full h-80 sm:h-[420px] bg-[#09090B]">
        {MAPS_API_KEY ? (
          <APIProvider
            apiKey={MAPS_API_KEY}
            libraries={['places', 'marker']}
            language="en"
            region="KE"
          >
            <InteractiveMapBody
              mapType={mapType}
              onPlaceResolved={setResolvedPlace}
              recenterSignal={recenterSignal}
            />
          </APIProvider>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center space-y-3">
            <MapPin className="w-8 h-8 text-[#7DD3FC]" aria-hidden="true" />
            <p className="text-sm font-semibold text-white">
              Tani Park, Shop No. 1 · Katani, Machakos
            </p>
            <a
              href={directMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0E5A6A] hover:bg-[#137A8C] text-white text-xs font-semibold"
            >
              <span>View Pin in Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        )}
      </div>
    </div>
  );
};
