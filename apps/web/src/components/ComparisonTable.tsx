import React from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
const ComparisonTable = ({
  modifications
}) => {
  return <div className="luxury-card p-6 overflow-x-auto">
      <h3 className="text-2xl font-semibold text-foreground mb-6 text-balance">
        Configurations comparison
      </h3>
      <Table>
        <TableHeader>
          <TableRow className="border-border hover:bg-transparent">
            <TableHead className="text-muted-foreground font-medium">Specification</TableHead>
            {modifications.map((mod, index) => <TableHead key={index} className="text-foreground font-semibold">
                {mod.variant}
              </TableHead>)}
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow className="border-border hover:bg-muted/30 transition-colors duration-200">
            <TableCell className="font-medium text-muted-foreground">Power (kW)</TableCell>
            {modifications.map((mod, index) => <TableCell key={index} className="text-foreground">{mod.power} kW</TableCell>)}
          </TableRow>
          <TableRow className="border-border hover:bg-muted/30 transition-colors duration-200">
            <TableCell className="font-medium text-muted-foreground">Torque (Nm)</TableCell>
            {modifications.map((mod, index) => <TableCell key={index} className="text-foreground">{mod.torque} Nm</TableCell>)}
          </TableRow>
          <TableRow className="border-border hover:bg-muted/30 transition-colors duration-200">
            <TableCell className="font-medium text-muted-foreground">0-100 km/h (s)</TableCell>
            {modifications.map((mod, index) => <TableCell key={index} className="text-foreground">{mod.acceleration}s</TableCell>)}
          </TableRow>
          <TableRow className="border-border hover:bg-muted/30 transition-colors duration-200">
            <TableCell className="font-medium text-muted-foreground">Range (km)</TableCell>
            {modifications.map((mod, index) => <TableCell key={index} className="text-foreground">{mod.range} km</TableCell>)}
          </TableRow>
          <TableRow className="border-border hover:bg-muted/30 transition-colors duration-200">
            <TableCell className="font-medium text-muted-foreground">Battery (kWh)</TableCell>
            {modifications.map((mod, index) => <TableCell key={index} className="text-foreground">{mod.batteryCapacity} kWh</TableCell>)}
          </TableRow>
          <TableRow className="border-border hover:bg-muted/30 transition-colors duration-200">
            <TableCell className="font-medium text-muted-foreground">Price tier</TableCell>
            {modifications.map((mod, index) => <TableCell key={index} className="text-primary font-medium">{mod.priceTier}</TableCell>)}
          </TableRow>
        </TableBody>
      </Table>
    </div>;
};
export default ComparisonTable;