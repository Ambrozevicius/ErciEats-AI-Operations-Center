(function() {

    var ORDER_TABLE =
        'x_1543815_erciea_0_ercieats_order';

    var RECOVERY_TABLE =
        'x_1543815_erciea_0_recovery_case';

    var LOG_TABLE =
        'x_1543815_erciea_0_ai_decision_log';


    var ORDER_FIELDS = {
        orderId: 'order_id',
        customerName: 'customer_name',
        restaurant: 'restaurant',
        orderStatus: 'order_status',
        delayMinutes: 'delay_minutes',
        riskScore: 'risk_score',
        riskLevel: 'risk_level',
        riskReason: 'risk_reason',
        recoveryStatus: 'recovery_status',
        humanApprovalRequired: 'human_approval_required',
        customerNotified: 'customer_notified'
    };


    var RECOVERY_FIELDS = {
        name: 'name',
        order: 'order',
        status: 'status',
        riskScore: 'risk_score',
        approvalStatus: 'approval_status',
        approvedBy: 'approved_by',
        openedAt: 'opened_at',
        closedAt: 'closed_at'
    };


    var LOG_FIELDS = {
        order: 'order',
        recoveryCase: 'recovery_case',
        agentName: 'agent_name',
        decision: 'decision',
        actionExecuted: 'action_executed',
        confidence: 'confidence',
        humanApprovalRequired: 'human_approval_required',
        outcome: 'outcome',
        executedAt: 'executed_at'
    };


    data.metrics = {
        monitored: 0,
        atRisk: 0,
        recovered: 0,
        awaitingApproval: 0,
        recoveryRate: 0,
        registeredAgents: 0
    };

    data.priorityOrders = [];
    data.approvals = [];
    data.decisions = [];
    data.generatedAt = new GlideDateTime().getDisplayValue();
    data.error = '';


    function normalizeChoice(value) {
        return String(value || '')
            .toLowerCase()
            .trim()
            .replace(/\s+/g, '_')
            .replace(/-/g, '_')
            .replace(/[^a-z0-9_]/g, '');
    }


    function getChoiceKey(record, fieldName) {
        var displayValue =
            record.getDisplayValue(fieldName);

        var internalValue =
            record.getValue(fieldName);

        return normalizeChoice(
            displayValue || internalValue
        );
    }


    function getBooleanValue(record, fieldName) {
        var value = record.getValue(fieldName);

        return value === '1' ||
            value === 'true' ||
            value === true;
    }


    function translateOrderStatus(key, fallback) {

        var labels = {
            preparing: 'Em preparo',
            in_delivery: 'Em entrega',
            at_risk: 'Em risco',
            recovered: 'Recuperado',
            cancelled: 'Cancelado',
            delivered: 'Entregue'
        };

        return labels[key] || fallback || '-';
    }


    function translateRisk(key, fallback) {

        var labels = {
            low: 'Baixo',
            medium: 'Médio',
            high: 'Alto',
            critical: 'Crítico'
        };

        return labels[key] || fallback || '-';
    }


    function translateRecovery(key, fallback) {

        if (key.indexOf('approv') !== -1) {
            return 'Aguardando aprovação';
        }

        var labels = {
            not_required: 'Não necessária',
            initiated: 'Iniciada',
            recovered: 'Recuperado',
            failed: 'Falhou'
        };

        return labels[key] || fallback || '-';
    }


    function translateApproval(key, fallback) {

        if (key.indexOf('request') !== -1) {
            return 'Solicitada';
        }

        if (key.indexOf('approv') !== -1) {
            return 'Aprovada';
        }

        var labels = {
            not_required: 'Não necessária',
            rejected: 'Rejeitada'
        };

        return labels[key] || fallback || '-';
    }


    function translateOutcome(key, fallback) {

        var labels = {
            pending: 'Pendente',
            escalated: 'Escalado',
            successful: 'Sucesso',
            rejected: 'Rejeitado',
            failed: 'Falhou'
        };

        return labels[key] || fallback || '-';
    }


    function getRiskClass(key) {

        if (key === 'critical') {
            return 'critical';
        }

        if (key === 'high') {
            return 'high';
        }

        if (key === 'medium') {
            return 'medium';
        }

        return 'low';
    }


    function getOutcomeClass(key) {

        if (key === 'successful') {
            return 'success';
        }

        if (key === 'failed' ||
            key === 'rejected') {

            return 'danger';
        }

        if (key === 'escalated') {
            return 'warning';
        }

        return 'neutral';
    }


    /*
     * PEDIDOS
     */

    var order = new GlideRecord(ORDER_TABLE);

    if (!order.isValid()) {
        data.error = 'Tabela de pedidos inválida.';
        return;
    }

    order.orderByDesc('sys_updated_on');
    order.query();

    var recoveryJourneyCount = 0;
    var priorityCount = 0;

    while (order.next()) {

        data.metrics.monitored++;

        var statusKey =
            getChoiceKey(
                order,
                ORDER_FIELDS.orderStatus
            );

        var riskKey =
            getChoiceKey(
                order,
                ORDER_FIELDS.riskLevel
            );

        var recoveryKey =
            getChoiceKey(
                order,
                ORDER_FIELDS.recoveryStatus
            );


        var isRecovered =
            recoveryKey === 'recovered';

        var isAwaitingApproval =
            recoveryKey.indexOf('approv') !== -1;

        var isRecovering =
            recoveryKey === 'initiated' ||
            isAwaitingApproval;

        var isAtRisk =
            statusKey === 'at_risk' ||
            (
                (
                    riskKey === 'high' ||
                    riskKey === 'critical'
                ) &&
                !isRecovered
            );


        if (isAtRisk) {
            data.metrics.atRisk++;
        }

        if (isRecovered) {
            data.metrics.recovered++;
        }

        if (
            recoveryKey &&
            recoveryKey !== 'not_required'
        ) {
            recoveryJourneyCount++;
        }


        /*
         * Mostra até 8 pedidos prioritários.
         */
        if (
            priorityCount < 8 &&
            (
                riskKey === 'high' ||
                riskKey === 'critical' ||
                isRecovering
            )
        ) {

            data.priorityOrders.push({

                sys_id:
                    order.getUniqueValue(),

                order_id:
                    order.getValue(
                        ORDER_FIELDS.orderId
                    ),

                customer:
                    order.getDisplayValue(
                        ORDER_FIELDS.customerName
                    ),

                restaurant:
                    order.getDisplayValue(
                        ORDER_FIELDS.restaurant
                    ),

                order_status:
                    translateOrderStatus(
                        statusKey,
                        order.getDisplayValue(
                            ORDER_FIELDS.orderStatus
                        )
                    ),

                delay_minutes:
                    order.getValue(
                        ORDER_FIELDS.delayMinutes
                    ) || '0',

                risk_score:
                    order.getValue(
                        ORDER_FIELDS.riskScore
                    ) || '0',

                risk_level:
                    translateRisk(
                        riskKey,
                        order.getDisplayValue(
                            ORDER_FIELDS.riskLevel
                        )
                    ),

                risk_class:
                    getRiskClass(riskKey),

                risk_reason:
                    order.getDisplayValue(
                        ORDER_FIELDS.riskReason
                    ),

                recovery_status:
                    translateRecovery(
                        recoveryKey,
                        order.getDisplayValue(
                            ORDER_FIELDS.recoveryStatus
                        )
                    ),

                approval_required:
                    getBooleanValue(
                        order,
                        ORDER_FIELDS
                            .humanApprovalRequired
                    ),

                customer_notified:
                    getBooleanValue(
                        order,
                        ORDER_FIELDS
                            .customerNotified
                    ),

                updated_at:
                    order.getDisplayValue(
                        'sys_updated_on'
                    )
            });

            priorityCount++;
        }
    }


    if (recoveryJourneyCount > 0) {

        data.metrics.recoveryRate =
            Math.round(
                (
                    data.metrics.recovered /
                    recoveryJourneyCount
                ) * 100
            );
    }


    /*
     * RECOVERY CASES E APROVAÇÕES
     */

    var recovery =
        new GlideRecord(RECOVERY_TABLE);

    if (recovery.isValid()) {

        recovery.orderByDesc('sys_updated_on');
        recovery.query();

        while (recovery.next()) {

            var recoveryStatusKey =
                getChoiceKey(
                    recovery,
                    RECOVERY_FIELDS.status
                );

            var approvalKey =
                getChoiceKey(
                    recovery,
                    RECOVERY_FIELDS.approvalStatus
                );


            var isPendingApproval =
                approvalKey.indexOf('request') !== -1 ||
                recoveryStatusKey.indexOf(
                    'waiting_approval'
                ) !== -1;


            if (!isPendingApproval) {
                continue;
            }


            data.metrics.awaitingApproval++;


            if (data.approvals.length < 6) {

                data.approvals.push({

                    sys_id:
                        recovery.getUniqueValue(),

                    name:
                        recovery.getDisplayValue(
                            RECOVERY_FIELDS.name
                        ),

                    order:
                        recovery.getDisplayValue(
                            RECOVERY_FIELDS.order
                        ),

                    risk_score:
                        recovery.getValue(
                            RECOVERY_FIELDS.riskScore
                        ) || '0',

                    status:
                        translateRecovery(
                            recoveryStatusKey,
                            recovery.getDisplayValue(
                                RECOVERY_FIELDS.status
                            )
                        ),

                    approval_status:
                        translateApproval(
                            approvalKey,
                            recovery.getDisplayValue(
                                RECOVERY_FIELDS
                                    .approvalStatus
                            )
                        ),

                    approved_by:
                        recovery.getDisplayValue(
                            RECOVERY_FIELDS.approvedBy
                        ),

                    opened_at:
                        recovery.getDisplayValue(
                            RECOVERY_FIELDS.openedAt
                        )
                });
            }
        }
    }


    /*
     * AI DECISION LOGS
     */

    var log = new GlideRecord(LOG_TABLE);
    var agentNames = {};

    if (log.isValid()) {

        if (
            log.isValidField(
                LOG_FIELDS.executedAt
            )
        ) {
            log.orderByDesc(
                LOG_FIELDS.executedAt
            );
        } else {
            log.orderByDesc('sys_created_on');
        }

        log.setLimit(50);
        log.query();

        while (log.next()) {

            var agentName =
                log.getDisplayValue(
                    LOG_FIELDS.agentName
                ) || 'Agente não identificado';

            agentNames[agentName] = true;


            if (data.decisions.length >= 8) {
                continue;
            }


            var outcomeKey =
                getChoiceKey(
                    log,
                    LOG_FIELDS.outcome
                );


            data.decisions.push({

                sys_id:
                    log.getUniqueValue(),

                agent:
                    agentName,

                order:
                    log.getDisplayValue(
                        LOG_FIELDS.order
                    ),

                recovery_case:
                    log.getDisplayValue(
                        LOG_FIELDS.recoveryCase
                    ),

                decision:
                    log.getDisplayValue(
                        LOG_FIELDS.decision
                    ),

                action:
                    log.getDisplayValue(
                        LOG_FIELDS.actionExecuted
                    ),

                confidence:
                    log.getDisplayValue(
                        LOG_FIELDS.confidence
                    ),

                human_approval_required:
                    getBooleanValue(
                        log,
                        LOG_FIELDS
                            .humanApprovalRequired
                    ),

                outcome:
                    translateOutcome(
                        outcomeKey,
                        log.getDisplayValue(
                            LOG_FIELDS.outcome
                        )
                    ),

                outcome_class:
                    getOutcomeClass(outcomeKey),

                executed_at:
                    log.getDisplayValue(
                        LOG_FIELDS.executedAt
                    ) ||
                    log.getDisplayValue(
                        'sys_created_on'
                    )
            });
        }
    }


    for (var agent in agentNames) {

        if (agentNames.hasOwnProperty(agent)) {
            data.metrics.registeredAgents++;
        }
    }

})();