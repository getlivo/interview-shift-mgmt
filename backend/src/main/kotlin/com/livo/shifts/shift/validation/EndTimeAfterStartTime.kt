package com.livo.shifts.shift.validation

import com.livo.shifts.shift.dto.ShiftRequest
import jakarta.validation.Constraint
import jakarta.validation.ConstraintValidator
import jakarta.validation.ConstraintValidatorContext
import jakarta.validation.Payload
import kotlin.reflect.KClass

@Target(AnnotationTarget.CLASS)
@Retention(AnnotationRetention.RUNTIME)
@Constraint(validatedBy = [EndTimeAfterStartTimeValidator::class])
annotation class EndTimeAfterStartTime(
    val message: String = "must be after startTime",
    val groups: Array<KClass<*>> = [],
    val payload: Array<KClass<out Payload>> = [],
)

class EndTimeAfterStartTimeValidator : ConstraintValidator<EndTimeAfterStartTime, ShiftRequest> {
    override fun isValid(value: ShiftRequest?, context: ConstraintValidatorContext): Boolean {
        if (value == null) return true
        val start = value.startTime ?: return true
        val end = value.endTime ?: return true
        if (!end.isAfter(start)) {
            context.disableDefaultConstraintViolation()
            context.buildConstraintViolationWithTemplate("must be after startTime")
                .addPropertyNode("endTime")
                .addConstraintViolation()
            return false
        }
        return true
    }
}
