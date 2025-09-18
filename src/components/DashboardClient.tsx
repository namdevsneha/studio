"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/use-auth";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Eye } from "lucide-react";
import { Button } from "./ui/button";

const mockPredictions = [
  {
    patientId: "P001",
    date: "2023-10-26",
    confidence: 0.92,
    status: "Review Needed",
  },
  {
    patientId: "P002",
    date: "2023-10-25",
    confidence: 0.15,
    status: "Benign",
  },
  {
    patientId: "P003",
    date: "2023-10-25",
    confidence: 0.88,
    status: "Review Needed",
  },
  {
    patientId: "P004",
    date: "2023-10-24",
    confidence: 0.95,
    status: "Malignant",
  },
  {
    patientId: "P005",
    date: "2023-10-22",
    confidence: 0.34,
    status: "Benign",
  },
];

const originalImage = PlaceHolderImages.find(
  (img) => img.id === "ultrasound-original"
);
const maskImage = PlaceHolderImages.find(
  (img) => img.id === "ultrasound-mask"
);


export default function DashboardClient() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return (
        <div className="container mx-auto p-4 md:p-8">
            <Skeleton className="h-12 w-1/3 mb-8" />
            <div className="space-y-4">
                {[...Array(5)].map((_, i) => <Skeleton key={i} className="h-16 w-full" />)}
            </div>
        </div>
    );
  }

  return (
    <div className="container mx-auto p-4 md:p-8">
      <h1 className="text-3xl font-bold font-headline mb-8">Doctor Dashboard</h1>
      <div className="rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Patient ID</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Images</TableHead>
              <TableHead>Confidence</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockPredictions.map((p) => (
              <TableRow key={p.patientId}>
                <TableCell className="font-medium">{p.patientId}</TableCell>
                <TableCell>{p.date}</TableCell>
                <TableCell>
                    <div className="flex items-center gap-2">
                        {originalImage && <Image src={originalImage.imageUrl} alt="Ultrasound" width={40} height={30} className="rounded-sm" />}
                        {maskImage && <Image src={maskImage.imageUrl} alt="Mask" width={40} height={30} className="rounded-sm" />}
                    </div>
                </TableCell>
                <TableCell>{(p.confidence * 100).toFixed(0)}%</TableCell>
                <TableCell>
                  <Badge
                    variant={
                      p.status === "Review Needed"
                        ? "secondary"
                        : p.status === "Malignant"
                        ? "destructive"
                        : "default"
                    }
                    className={p.status === 'Benign' ? 'bg-green-100 text-green-800' : ''}
                  >
                    {p.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                    <Button variant="ghost" size="icon">
                        <Eye className="h-4 w-4" />
                        <span className="sr-only">View Details</span>
                    </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
