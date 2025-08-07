import { WeatherAlert } from '@/types/weather';
import { AlertTriangle, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

interface WeatherAlertsProps {
  alerts: WeatherAlert[];
}

export default function WeatherAlerts({ alerts }: WeatherAlertsProps) {
  const [dismissedAlerts, setDismissedAlerts] = useState<Set<string>>(new Set());

  if (!alerts.length) return null;

  const activeAlerts = alerts.filter(alert => 
    !dismissedAlerts.has(`${alert.start}-${alert.event}`)
  );

  if (!activeAlerts.length) return null;

  const dismissAlert = (alert: WeatherAlert) => {
    setDismissedAlerts(prev => new Set(prev).add(`${alert.start}-${alert.event}`));
  };

  return (
    <div className="space-y-3">
      {activeAlerts.map((alert, index) => {
        const endTime = new Date(alert.end * 1000).toLocaleString();
        
        return (
          <div 
            key={`${alert.start}-${alert.event}-${index}`}
            className="bg-yellow-50 border border-yellow-200 rounded-lg p-4"
            data-testid={`weather-alert-${index}`}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-3 flex-1">
                <AlertTriangle className="h-5 w-5 text-yellow-600 mt-1 flex-shrink-0" />
                <div className="flex-1">
                  <h4 className="font-medium text-yellow-800" data-testid={`alert-title-${index}`}>
                    {alert.event}
                  </h4>
                  <p className="text-sm text-yellow-700 mt-1" data-testid={`alert-description-${index}`}>
                    {alert.description}
                  </p>
                  <p className="text-xs text-yellow-600 mt-2" data-testid={`alert-valid-until-${index}`}>
                    Valid until {endTime}
                  </p>
                  {alert.sender_name && (
                    <p className="text-xs text-yellow-500 mt-1" data-testid={`alert-sender-${index}`}>
                      Source: {alert.sender_name}
                    </p>
                  )}
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => dismissAlert(alert)}
                className="text-yellow-600 hover:text-yellow-800 p-1 h-auto"
                data-testid={`button-dismiss-alert-${index}`}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
