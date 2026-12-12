import * as React from "react";
import { Link } from "react-router-dom";
import { styled } from "@mui/material/styles";

const linkStyles = {
  color: "inherit",
  textDecoration: "none",
};

const ExternalLink = styled("a")(linkStyles);
const InternalLink = styled(Link)(linkStyles);

export interface ITileLinkProps {
  /**
   * URL of this link pointing to.
   * If the link is point to external route path, remember to
   * specify protocol in URL.
   */
  to: string;
  /**
   * Determine if the URL is external or not.
   * By default, the link is internal.
   */
  external?: boolean;
  /**
   * Same functionality as the `target` props in HTML anchor (<a>) element
   */
  target?: string;
  children: React.ReactNode;
}

export function TileLink({ to, external, target, children }: ITileLinkProps) {
  if (external) {
    return (
      <ExternalLink href={to} target={target} rel="noopener">
        {children}
      </ExternalLink>
    );
  }
  return (
    <InternalLink to={to} target={target}>
      {children}
    </InternalLink>
  );
}
