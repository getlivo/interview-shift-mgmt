package com.livo.shifts.shift.dto

import com.livo.shifts.shift.entity.Category
import com.livo.shifts.shift.validation.EndTimeAfterStartTime
import jakarta.validation.constraints.DecimalMin
import jakarta.validation.constraints.Max
import jakarta.validation.constraints.Min
import jakarta.validation.constraints.NotNull
import jakarta.validation.constraints.Size
import java.math.BigDecimal
import java.time.LocalDateTime

@EndTimeAfterStartTime
data class ShiftRequest(
    @field:NotNull(message = "unitId is required")
    val unitId: Long?,

    @field:NotNull(message = "category is required")
    val category: Category?,

    @field:NotNull(message = "capacity is required")
    @field:Min(value = 1, message = "must be at least 1")
    @field:Max(value = 5, message = "must be at most 5")
    val capacity: Int?,

    @field:NotNull(message = "startTime is required")
    val startTime: LocalDateTime?,

    @field:NotNull(message = "endTime is required")
    val endTime: LocalDateTime?,

    @field:NotNull(message = "hourlyRate is required")
    @field:DecimalMin(value = "0.01", message = "must be greater than 0")
    val hourlyRate: BigDecimal?,

    @field:Size(max = 500, message = "must be at most 500 characters")
    val notes: String? = null,
)
