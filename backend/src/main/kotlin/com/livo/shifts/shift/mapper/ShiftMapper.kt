package com.livo.shifts.shift.mapper

import com.livo.shifts.shift.dto.ShiftRequest
import com.livo.shifts.shift.dto.ShiftResponse
import com.livo.shifts.shift.dto.UnitSummary
import com.livo.shifts.shift.entity.Shift
import com.livo.shifts.shift.entity.ShiftStatus
import com.livo.shifts.unit.entity.WorkUnit
import java.math.BigDecimal
import java.math.RoundingMode
import java.time.Duration

fun Shift.toResponse(): ShiftResponse {
    val workUnit = unit
    return ShiftResponse(
        id = requireNotNull(id),
        unit = UnitSummary(
            id = requireNotNull(workUnit.id),
            code = workUnit.code,
            name = workUnit.name,
        ),
        category = category,
        capacity = capacity,
        startTime = startTime,
        endTime = endTime,
        hourlyRate = hourlyRate,
        totalPay = calculateTotalPay(hourlyRate, startTime, endTime),
        status = status,
        notes = notes,
        createdAt = createdAt,
    )
}

fun ShiftRequest.toEntity(workUnit: WorkUnit): Shift =
    Shift(
        unit = workUnit,
        category = requireNotNull(category),
        capacity = requireNotNull(capacity),
        startTime = requireNotNull(startTime),
        endTime = requireNotNull(endTime),
        hourlyRate = requireNotNull(hourlyRate),
        status = ShiftStatus.OPEN,
        notes = notes?.trim()?.takeIf { it.isNotEmpty() },
    )

fun calculateTotalPay(
    hourlyRate: BigDecimal,
    startTime: java.time.LocalDateTime,
    endTime: java.time.LocalDateTime,
): BigDecimal {
    val minutes = Duration.between(startTime, endTime).toMinutes()
    val hours = BigDecimal(minutes).divide(BigDecimal(60), 4, RoundingMode.HALF_UP)
    return hourlyRate.multiply(hours).setScale(2, RoundingMode.HALF_UP)
}
