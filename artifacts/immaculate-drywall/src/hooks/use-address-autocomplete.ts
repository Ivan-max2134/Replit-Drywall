import { useEffect, useRef, useCallback } from "react";
import { setOptions, importLibrary } from "@googlemaps/js-api-loader";

const API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

export interface AddressComponents {
  streetAddress: string;
  city: string;
  state: string;
  postalCode: string;
}

type OnPlaceSelected = (components: AddressComponents) => void;

let configured = false;

function ensureConfigured() {
  if (!configured) {
    setOptions({ key: API_KEY! });
    configured = true;
  }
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
    if (!API_KEY) {
      console.warn("[AddressAutocomplete] VITE_GOOGLE_MAPS_API_KEY is not set — autocomplete disabled.");
      return;
    }
    if (!inputRef.current) return;

    let cancelled = false;

    ensureConfigured();
    importLibrary("places")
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
      .catch((err) => {
        console.error("[AddressAutocomplete] Failed to load Google Places library:", err);
      });

    return () => {
      cancelled = true;
      cleanup();
    };
  }, [inputRef, cleanup]);
}
