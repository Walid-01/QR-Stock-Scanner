import React from "react";
import {
  LayoutDashboard,
  PackageSearch,
  QrCode,
  ArrowLeftRight,
  ClipboardList,
  Wrench,
  LogOut,
  Moon,
  Sun,
  Boxes,
  Cube,
  Camera,
  History,
} from "lucide-react";

export const Icon = {
  dashboard: (props) => <LayoutDashboard size={18} {...props} />,
  inventory: (props) => <PackageSearch size={18} {...props} />,
  qr_scanner: (props) => <QrCode size={18} {...props} />,
  transfers: (props) => <ArrowLeftRight size={18} {...props} />,
  requests: (props) => <ClipboardList size={18} {...props} />,
  maintenance: (props) => <Wrench size={18} {...props} />,
  logout: (props) => <LogOut size={16} {...props} />,
  moon: (props) => <Moon size={18} {...props} />,
  sun: (props) => <Sun size={18} {...props} />,
  input: (props) => <Boxes size={18} {...props} />,
  output: (props) => <Cube size={18} {...props} />,
  camera: (props) => <Camera size={34} {...props} />,
  history: (props) => <History size={14} {...props} />,
};