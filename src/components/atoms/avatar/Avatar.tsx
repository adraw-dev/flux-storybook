import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { createAvatarComponent } from "@/infrastructure/uiComponentEditor";
import type { ComponentData } from "@/infrastructure/models";
import { ensureIconsInitialized } from "@/infrastructure/iconService";

import "./Avatar.css";
import { IconButton } from "../icon-button";

export interface AvatarProps {
  mode?: "Light blue" | "Light green";
  size?: "XXS" | "XS" | "S" | "M" | "L";
  background?:
    | "Brand"
    | "Image"
    | "Grey"
    | "Violet"
    | "Turquoise"
    | "Yellow"
    | "Orange";
  initials?: string;
  imageUrl?: string;
  isClickable?: boolean;
  id?: string;
  onClickAvatar?: (clicked: boolean) => void;
}

export function Avatar({
  mode = "Light blue",
  size = "M",
  background = "Brand",
  initials = "",
  imageUrl = "",
  isClickable = false,
  id = "avatar",
  onClickAvatar,
}: Readonly<AvatarProps>) {
  const [mainStyles, setMainStyles] = useState<Record<string, string>>({});
  const [labelStyle, setLabelStyle] = useState<Record<string, string>>({});

  useEffect(() => {
    ensureIconsInitialized();
  }, []);

  useEffect(() => {
    const componentData: ComponentData = {
      component: "Avatar",
      mode,
      componentName: "avatar",
      style: background,
      size,
      state: "Default",
    };

    let cancelled = false;

    createAvatarComponent(componentData)
      .then((data) => {
        if (cancelled) return;
        setMainStyles(data.mainStyles ?? {});
        setLabelStyle(data.labelStyles ?? {});
      })
      .catch((error) => {
        console.error("Error loading Avatar styles:", error);
      });

    return () => {
      cancelled = true;
    };
  }, [mode, size, background]);

  const adaptedInitials = useMemo(() => {
    if (size === "XXS") {
      return initials.slice(0, 1).toUpperCase();
    }
    if (initials.length > 2) {
      return initials.slice(0, 2).toUpperCase();
    }
    return initials.toUpperCase();
  }, [initials, size]);

  const isPointer = size === "M" || size === "L" ? true : isClickable;

  const profileIcon =
    background === "Image" ? "fa-regular fa-pen" : "fa-regular fa-camera";

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onClickAvatar?.(true);
    }
  };

  return (
    <button
      type="button"
      className={`profile-avatar${isPointer ? " cursor-pointer" : ""}`}
      id={id}
      style={mainStyles as CSSProperties}
      onClick={() => onClickAvatar?.(true)}
      onKeyDown={handleKeyDown}
      data-testid="avatar-button"
    >
      {background !== "Image" && adaptedInitials && (
        <p className="initials-text" style={labelStyle as CSSProperties}>
          {adaptedInitials}
        </p>
      )}

      {background === "Image" && imageUrl && (
        <img src={imageUrl} className="profile-image" alt="avatar de perfil" />
      )}

      {(size === "M" || size === "L") && (
        <div className="profile-edit">
          <IconButton
            classname="profile-icon"
            mode={mode}
            icon={profileIcon}
            size="XS"
          />
        </div>
      )}
    </button>
  );
}
