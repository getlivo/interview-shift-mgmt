package com.livo.shifts.shift.repository

import com.livo.shifts.shift.entity.Category
import com.livo.shifts.shift.entity.Shift
import com.livo.shifts.shift.entity.ShiftStatus
import org.springframework.data.jpa.repository.EntityGraph
import org.springframework.data.jpa.repository.JpaRepository

interface ShiftRepository : JpaRepository<Shift, Long> {
    @EntityGraph(attributePaths = ["unit"])
    fun findAllByOrderByCreatedAtDesc(): List<Shift>

    @EntityGraph(attributePaths = ["unit"])
    fun findByStatusOrderByCreatedAtDesc(status: ShiftStatus): List<Shift>

    @EntityGraph(attributePaths = ["unit"])
    fun findByCategoryOrderByCreatedAtDesc(category: Category): List<Shift>

    @EntityGraph(attributePaths = ["unit"])
    fun findByStatusAndCategoryOrderByCreatedAtDesc(
        status: ShiftStatus,
        category: Category,
    ): List<Shift>

    @EntityGraph(attributePaths = ["unit"])
    override fun findById(id: Long): java.util.Optional<Shift>
}
