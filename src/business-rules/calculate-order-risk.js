
(function executeRule(current, previous) {

    var delayMinutes =
        parseInt(current.getValue('delay_minutes'), 10) || 0;

    var restaurantLoad =
        current.getValue('restaurant_load') || 'normal';

    var courierAvailability =
        current.getValue('courier_availability') || 'normal';

    var riskScore = 0;
    var riskReasons = [];

    /*
     * Delivery delay contributes up to 50 points.
     */
    if (delayMinutes >= 20) {
        riskScore += 50;
        riskReasons.push(
            'Atraso estimado de ' + delayMinutes + ' minutos'
        );
    } else if (delayMinutes >= 10) {
        riskScore += 30;
        riskReasons.push(
            'Atraso estimado de ' + delayMinutes + ' minutos'
        );
    }

    /*
     * Restaurant capacity contributes up to 35 points.
     */
    if (restaurantLoad === 'overloaded') {
        riskScore += 35;
        riskReasons.push('Restaurante sobrecarregado');
    } else if (restaurantLoad === 'high') {
        riskScore += 20;
        riskReasons.push('Alta carga no restaurante');
    }

    /*
     * Courier availability contributes up to 35 points.
     */
    if (courierAvailability === 'critical') {
        riskScore += 35;
        riskReasons.push(
            'Disponibilidade crítica de entregadores'
        );
    } else if (courierAvailability === 'low') {
        riskScore += 20;
        riskReasons.push(
            'Baixa disponibilidade de entregadores'
        );
    }

    var riskLevel = 'low';

    if (riskScore >= 80) {
        riskLevel = 'critical';
    } else if (riskScore >= 60) {
        riskLevel = 'high';
    } else if (riskScore >= 30) {
        riskLevel = 'medium';
    }

    current.setValue('risk_score', riskScore);
    current.setValue('risk_level', riskLevel);

    current.setValue(
        'risk_reason',
        riskReasons.length
            ? riskReasons.join(' | ')
            : 'Operação dentro do esperado'
    );

    current.setValue(
        'human_approval_required',
        riskLevel === 'critical'
    );

    /*
     * Initialize the recovery lifecycle only when it has
     * not already been defined by another process.
     */
    if (!current.getValue('recovery_status')) {
        current.setValue(
            'recovery_status',
            'not_required'
        );
    }

})(current, previous);