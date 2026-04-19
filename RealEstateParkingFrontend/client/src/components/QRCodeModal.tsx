import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
// import { QRCodeSVG } from "qrcode.react";
import { Button } from "./ui/button";
import { Download } from "lucide-react";

interface QRCodeModalProps {
  isOpen: boolean;
  onClose: () => void;
  reservationId: string;
  spotNumber: string;
}

export default function QRCodeModal({ isOpen, onClose, reservationId, spotNumber }: QRCodeModalProps) {
  const downloadQR = () => {
    const svg = document.getElementById("reservation-qr");
    if (!svg) return;
    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    const img = new Image();
    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx?.drawImage(img, 0, 0);
      const pngFile = canvas.toDataURL("image/png");
      const downloadLink = document.createElement("a");
      downloadLink.download = `Parking-Spot-${spotNumber}.png`;
      downloadLink.href = pngFile;
      downloadLink.click();
    };
    img.src = "data:image/svg+xml;base64," + btoa(svgData);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md text-center">
        <DialogHeader>
          <DialogTitle className="text-2xl">Entry Permit</DialogTitle>
          <DialogDescription>
            Scan this at the gate for Spot {spotNumber}
          </DialogDescription>
        </DialogHeader>
        <div className="flex justify-center p-6 bg-muted rounded-lg h-64 items-center">
   <p className="text-muted-foreground font-mono">[QR CODE: {reservationId}]</p>
</div>
        <div className="flex flex-col gap-2">
          <Button onClick={downloadQR} className="w-full gap-2">
            <Download className="w-4 h-4" /> Download Permit
          </Button>
          <Button variant="ghost" onClick={onClose} className="w-full">
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}