import { Resvg } from '@resvg/resvg-js';
import * as fs from 'fs';
import * as path from 'path';

const svgContent = `
<svg width="1024" height="1024" viewBox="0 0 1024 1024" xmlns="http://w3.org">
  <rect width="1024" height="1024" fill="#F6F2E9" />
  <rect x="20" y="20" width="984" height="984" fill="none" stroke="#1C1B18" stroke-width="3" />
  <rect x="26" y="26" width="972" height="972" fill="none" stroke="#1C1B18" stroke-width="1" />

  <text x="512" y="84" font-family="Georgia, 'Times New Roman', serif" font-size="54" font-weight="bold" fill="#111111" text-anchor="middle" letter-spacing="3">THE GLOBAL CHRONICLE</text>
  
  <line x1="40" y1="100" x2="984" y2="100" stroke="#1C1B18" stroke-width="2" />
  <text x="50" y="120" font-family="Arial, Helvetica, sans-serif" font-size="13" font-weight="bold" fill="#222222">VOL. CXXVI · NO. 340</text>
  <text x="512" y="120" font-family="Georgia, 'Times New Roman', serif" font-size="15" font-weight="bold" fill="#111111" text-anchor="middle">SUNDAY, 6 DECEMBER 2026 · WORLD EDITION</text>
  <text x="974" y="120" font-family="Arial, Helvetica, sans-serif" font-size="13" font-weight="bold" fill="#222222" text-anchor="end">ONE PAGE DIGEST</text>
  <line x1="40" y1="130" x2="984" y2="130" stroke="#1C1B18" stroke-width="3" />

  <g transform="translate(40, 145)">
    <rect x="0" y="0" width="145" height="22" fill="#9E1B18" />
    <text x="72.5" y="15" font-family="Arial, Helvetica, sans-serif" font-size="11" font-weight="bold" fill="#FFFFFF" text-anchor="middle" letter-spacing="1">TOP LEAD STORY</text>
    
    <text x="0" y="54" font-family="Georgia, 'Times New Roman', serif" font-size="31" font-weight="bold" fill="#111111">Israel Kills Hamas Military Chief as Deadline</text>
    <text x="0" y="88" font-family="Georgia, 'Times New Roman', serif" font-size="31" font-weight="bold" fill="#111111">Looms for Push to Oust Netanyahu</text>
    
    <text x="0" y="118" font-family="Georgia, 'Times New Roman', serif" font-size="15" fill="#1E1E1E">
      <tspan x="0" dy="0">Israeli forces killed Hamas military commander Nafiz Sabih in an overnight airstrike</tspan>
      <tspan x="0" dy="21">in Gaza City on Sunday, the IDF and Shin Bet confirmed. Meanwhile, Israeli opposition</tspan>
      <tspan x="0" dy="21">leader Gadi Eisenkot faces a midnight deadline to form a coalition government and</tspan>
      <tspan x="0" dy="21">unseat Prime Minister Benjamin Netanyahu following October's inconclusive election.</tspan>
    </text>
    <text x="0" y="206" font-family="Arial, Helvetica, sans-serif" font-size="12" font-weight="bold" fill="#555555">Source: Reuters / NBC News · 6 December 2026</text>

    <g transform="translate(650, 12)">
      <rect x="0" y="0" width="294" height="196" fill="#232931" stroke="#1C1B18" stroke-width="1.5" />
      <circle cx="220" cy="55" r="32" fill="#D9534F" opacity="0.85" />
      <circle cx="220" cy="55" r="24" fill="none" stroke="#F6F2E9" stroke-width="2" />
      <line x1="220" y1="55" x2="220" y2="38" stroke="#F6F2E9" stroke-width="2.5" />
      <line x1="220" y1="55" x2="233" y2="55" stroke="#F6F2E9" stroke-width="2.5" />
      <rect x="18" y="115" width="42" height="81" fill="#393E46" />
      <rect x="68" y="92" width="52" height="104" fill="#4E545C" />
      <path d="M130,196 L130,125 Q155,95 180,125 L180,196 Z" fill="#393E46" />
      <rect x="190" y="108" width="46" height="88" fill="#4E545C" />
      <rect x="244" y="130" width="36" height="66" fill="#393E46" />
      <line x1="0" y1="196" x2="294" y2="196" stroke="#1C1B18" stroke-width="2" />
      <text x="147" y="184" font-family="Arial, Helvetica, sans-serif" font-size="10" font-weight="bold" fill="#F6F2E9" text-anchor="middle" letter-spacing="1">GAZA &amp; JERUSALEM · DEC 6, 2026</text>
    </g>
  </g>

  <line x1="40" y1="372" x2="984" y2="372" stroke="#1C1B18" stroke-width="2" />

  <g transform="translate(40, 388)">
    <text x="0" y="14" font-family="Arial, Helvetica, sans-serif" font-size="11" font-weight="bold" fill="#9E1B18" letter-spacing="1">SOUTH ASIA · SECURITY &amp; BUSINESS</text>
    <text x="0" y="42" font-family="Georgia, 'Times New Roman', serif" font-size="21" font-weight="bold" fill="#111111">Barrick Suspends Pakistan Mine</text>
    <text x="0" y="66" font-family="Georgia, 'Times New Roman', serif" font-size="21" font-weight="bold" fill="#111111">After Militants Kill 8 Hostages</text>
    
    <g transform="translate(0, 80)">
      <rect x="0" y="0" width="120" height="86" fill="#D8C9B4" stroke="#1C1B18" stroke-width="1" />
      <polygon points="10,86 48,24 88,86" fill="#7D6B5D" />
      <polygon points="52,86 85,36 115,86" fill="#5C4D42" />
      <circle cx="92" cy="22" r="10" fill="#B84A39" />
    </g>

    <text x="132" y="96" font-family="Georgia, 'Times New Roman', serif" font-size="14" fill="#1E1E1E">
      <tspan x="132" dy="0">Canadian miner Barrick halted work at its Reko</tspan>
      <tspan x="132" dy="19">Diq copper-gold project in Balochistan after</tsp
