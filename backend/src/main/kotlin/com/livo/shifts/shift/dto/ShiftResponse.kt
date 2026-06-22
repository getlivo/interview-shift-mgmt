package com.livo.shifts.shift.dto

import com.livo.shifts.shift.entity.Category
import com.livo.shifts.shift.entity.ShiftStatus
import java.math.BigDecimal
import java.time.LocalDateTime

data class UnitSummary(
    val id: Long,
    val code: String,
    val name: String,
)

data class ShiftResponse(
    val id: Long,
    val unit: UnitSummary,
    val category: Category,
    val capacity: Int,
    val startTime: LocalDateTime,
    val endTime: LocalDateTime,
    val hourlyRate: BigDecimal,
    val totalPay: BigDecimal,
    val status: ShiftStatus,
    val notes: String?,
    val createdAt: LocalDateTime,
)
