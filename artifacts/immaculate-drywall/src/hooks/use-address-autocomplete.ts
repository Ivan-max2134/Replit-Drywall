import { useEffect, useRef, useCallback } from "react";

const API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

export interface AddressComponents {
  streetAddress: string;
  city: string;
  state: string;
  postalCode: string;
}

type OnPlaceSelected = (components: AddressComponents) => void;

let loaderPromise: Promise<void> | null = null;

function loadGoogleMapsApi(): Promise<void> {
  if (loaderPromise) return loaderPromise;
  if (typeof google !== "undefined" && google.maps?.places) {
    return Promise.resolve();
  }

  loaderPromise = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = `https://maps.googleapis.com/maps/api/js?key=${API_KEY}&libraries=places`;
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = () => {
      loaderPromise = null;
      reject(new Error("Failed to load Google Maps API"));
    };
    document.head.appendChild(script);
  });

  return loaderPromise;
}

function extractComponent(
  place: google.maps.places.PlaceResult,
  type: string,
  form: "long" | "short" = "long"
): string {
  const component = place.address_components?.find((c) => c.types.includes(type));
  return component ? (form === "short" ? component.short_name : component.long_name) : "";
}

export function useAddressAutocomplete(
  inputRef: React.RefObject<HTMLInputElement | null>,
  onPlaceSelected: OnPlaceSelected
) {
  const autocompleteRef = useRef<google.maps.places.Autocomplete | null>(null);
  const callbackRef = useRef(onPlaceSelected);
  callbackRef.current = onPlaceSelected;

  const cleanup = useCallback(() => {
    if (autocompleteRef.current) {
      google.maps.event.clearInstanceListeners(autocompleteRef.current);
      autocompleteRef.current = null;
    }
    const containers = document.querySelectorAll(".pac-container");
    containers.forEach((c) => c.remove());
  }, []);

  useEffect(() => {
    if (!API_KEY || !inputRef.current) return;

    let cancelled = false;

    loadGoogleMapsApi()
      .then(() => {
        if (cancelled || !inputRef.current) return;

        const autocomplete = new google.maps.places.Autocomplete(inputRef.current, {
          types: ["address"],
          componentRestrictions: { country: "us" },
          fields: ["address_components"],
        });

        autocompleteRef.current = autocomplete;

        autocomplete.addListener("place_changed", () => {
          const place = autocomplete.getPlace();
          if (!place?.address_components) return;

          const streetNumber = extractComponent(place, "street_number");
          const route = extractComponent(place, "route");
          const streetAddress = streetNumber ? `${streetNumber} ${route}` : route;
          const city = extractComponent(place, "locality");
          const state = extractComponent(place, "administrative_area_level_1", "short");
          const postalCode = extractComponent(place, "postal_code");

          callbackRef.current({ streetAddress, city, state, postalCode });
        });
      })
      .catch(() => {});

    return () => {
      cancelled = true;
      cleanup();
    };
  }, [inputRef, cleanup]);
}
